const express = require("express");
const app = express();
const path = require("path");
const PORT = 3000;
const fs = require('fs');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");


app.get("/", (req, res) => {
    fs.readdir(`./files`, (err, files) => {
        res.render("index", { files: files });
    })
})

app.get("/files/:filename", (req, res) => {
    fs.readFile(`./files/${req.params.filename}`, "utf-8", (err, filedata) => {
        res.render("show", { filename: req.params.filename, filedata: filedata });
    })
})

app.post("/create", (req, res) => {
    fs.writeFile(`./files/${req.body.title.split(" ").join("")}.txt`, req.body.details, (err) => {
        if (err) {
            console.log(err);
        } else {
           res.redirect("/");
        }
    });
})


app.get("/edit/:filename", (req, res) => {
    res.render("edit", { filename: req.params.filename });
})

app.post("/edit", (req, res) => {
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`, (err) => {
        res.redirect('/')
        console.log(req.body);
        if (err) {
            console.log(err);
        } else {
            console.log("File Renamed");
        }
    })
})

app.listen(PORT, () => {
    console.log(`the server is running on http://localhost:${PORT}`);
})