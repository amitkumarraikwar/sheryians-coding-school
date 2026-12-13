# Normal Auth App

Normal Auth App is a simple user authentication and text posting application built using Node.js, Express.js, MongoDB, and EJS.

The main goal of this project is to understand how user authentication works and how users can create, manage, and interact with posts.

## Project Features

Users will be able to:

- Create a new account.
- Log in using their email and password.
- Log out from their account.
- View their own profile.
- Create text posts and share whatever is on their mind.
- Like and unlike posts.
- Edit their own posts.
- Access protected pages only when logged in.

Users who are not logged in cannot access the profile page.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for the backend |
| Express.js | Handles routes and server requests |
| MongoDB | Stores user and post data |
| Mongoose | Communicates with MongoDB |
| EJS | Renders dynamic HTML pages |
| Tailwind CSS | Styles the user interface |
| bcrypt | Hashes user passwords |
| JSON Web Token (JWT) | Handles user authentication |
| Cookie Parser | Reads authentication cookies |

## Project Structure

```text
normal-auth-app/
│
├── models/
│   ├── post.model.js
│   └── user.model.js
│
├── views/
│   ├── index.ejs
│   ├── login.ejs
│   └── register.ejs
│
├── public/
│
├── node_modules/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

### Folder and File Details

**models/**

Contains the database models.

- `user.model.js` - Defines the structure of user data.
- `post.model.js` - Defines the structure of post data.

**views/**

Contains the EJS templates used to display web pages.

- `index.ejs` - Main profile page.
- `login.ejs` - Login page.
- `register.ejs` - Registration page.

**public/**

Stores static files such as images, CSS, and JavaScript files.

**app.js**

The main application file. It handles server setup, middleware, authentication, and application routes.

## Current Development Progress

### Completed

- [x] Express server setup.
- [x] EJS view engine setup.
- [x] Registration page design.
- [x] Login page design.
- [x] User registration route.
- [x] User data saved in MongoDB.
- [x] Password hashing using bcrypt.
- [x] Login authentication.
- [x] JWT token generation.
- [x] Authentication token stored in cookies.
- [x] Protected profile route.
- [x] Logout functionality.
- [x] Redirect unauthenticated users to the login page.

### Pending

- [ ] Create text posts.
- [ ] Display all posts.
- [ ] Like posts.
- [ ] Unlike posts.
- [ ] Allow users to edit their own posts.
- [ ] Prevent users from editing other users' posts.

## How Authentication Works

1. A new user creates an account using the registration page.
2. The password is hashed before being stored in MongoDB.
3. The user can log in using their email and password.
4. The server checks the user's credentials.
5. After successful login, a JWT token is generated and stored in a cookie.
6. Protected routes verify the JWT token before allowing access.
7. When the user logs out, the authentication cookie is cleared.

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/amitkumarraikwar/sheryians-coding-school.git
```

**2. Open the project directory**

```bash
cd normal-auth-app
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory.

```env
PORT=2026
JWT_SECRET=your_secret_key
```

**5. Start the server**

```bash
node app.js
```

**6. Open the application**

Visit:

```text
http://localhost:2026
```

Make sure MongoDB is running and the database connection is configured in your project.

## Project Purpose

This project is being developed for learning and practicing backend development.

It focuses on understanding user authentication, database operations, protected routes, cookies, JWT, and CRUD operations using Node.js and Express.js.

More features will be added as development continues.