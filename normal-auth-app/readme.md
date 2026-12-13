# NovaEdge - Authentication & Social Post App

A beginner-friendly full-stack web application built using Node.js, Express.js, MongoDB, Mongoose, and EJS.

The application allows users to create accounts, log in securely, manage their profiles, publish text posts, and like or unlike posts shared by other users.

## Features

### User Authentication
- User registration with username, name, email, password, and age.
- Password hashing using bcrypt.
- User login with email and password.
- JWT-based authentication.
- HTTP-only cookies for storing authentication tokens.
- Logout functionality.
- Protected routes for authenticated users.

### User Profile
- View personal profile information.
- Display name, username, email, and age.
- Access profile through the navigation bar.

### Posts
- Create text-based posts.
- Maximum post length of 2,000 characters.
- Display posts from all users.
- Show post author's name and username.
- Display post creation date.
- Sort posts by newest first.

### Like & Unlike
- Like posts shared by other users.
- Unlike previously liked posts.
- Display total likes on each post.
- Highlight the Like button when the logged-in user has liked a post.
- Prevent duplicate likes using MongoDB `$addToSet`.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| Tailwind CSS | Styling |
| bcrypt | Password hashing |
| JSON Web Token | Authentication |
| Cookie Parser | Reading authentication cookies |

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
│   ├── register.ejs
│   ├── profile.ejs
│   └── error.ejs
│
├── public/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd normal-auth-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is installed and running locally.

The application currently connects to:

```text
mongodb://localhost:27017/authapptrail
```

### 5. Start the Application

```bash
node app.js
```

Or, if you have Nodemon installed:

```bash
npx nodemon app.js
```

Open the application:

```text
http://localhost:2026
```

## Application Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Homepage and posts feed |
| GET | `/register` | Registration page |
| POST | `/register` | Register a new user |
| GET | `/login` | Login page |
| POST | `/login` | Authenticate user |
| GET | `/profile` | View user profile |
| POST | `/logout` | Log out user |
| POST | `/post` | Create a new post |
| POST | `/like/:id` | Like or unlike a post |
| GET | `/error` | Static error page |

## Learning Objectives

This project was created to practice and understand:

- Express.js routing and middleware.
- MongoDB database operations.
- Mongoose schemas and relationships.
- Password hashing and authentication.
- JWT generation and verification.
- Cookies and protected routes.
- EJS templates and dynamic rendering.
- CRUD operations.
- MongoDB population using `populate()`.
- MongoDB update operators such as `$pull` and `$addToSet`.
- Handling form submissions using POST requests.

## Current Development Status

- [x] User registration
- [x] Password hashing
- [x] User login
- [x] JWT authentication
- [x] Cookie-based authentication
- [x] Protected routes
- [x] User profile page
- [x] User logout
- [x] Create text posts
- [x] Display posts from all users
- [x] Display post author information
- [x] Like posts
- [x] Unlike posts
- [x] Display like count
- [ ] Edit posts
- [ ] Delete posts
- [ ] AJAX-based Like/Unlike without page reload

## Future Improvements

- Add post editing and deletion.
- Add user profile editing.
- Add comments on posts.
- Add user profile pictures.
- Implement AJAX-based interactions.
- Add pagination or infinite scrolling.
- Improve error handling and validation.
- Add CSRF protection and stronger authentication security.

## Author

**Amit Kumar Raikwar**

Full Stack Web Developer

GitHub: https://github.com/amitkumarraikwar

Portfolio: https://amitkumarraikwar.dev

---

This project is part of my full-stack web development learning journey.
