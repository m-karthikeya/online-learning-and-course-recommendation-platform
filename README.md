# Online Learning And Course Recommendation Platform

A full-stack web application designed to provide a personalized learning experience. The platform features secure authentication, dynamic course recommendations based on user interests, and interactive progress tracking using the MERN stack.

## Features

* **Secure Authentication:** JSON Web Token (JWT) based login, registration, and account deletion functionality. Password hashing is handled via bcryptjs.
* **Recommendation Engine:** A content-based filtering algorithm that matches user interests with course categories while explicitly excluding courses the user has already enrolled in.
* **Learner Dashboard:** A centralized interface displaying "Recommended For You", "My Learning" (enrolled courses), and "Explore All Courses".
* **Interactive Progress Tracking:** Users can update their course module progress directly from the dashboard, which triggers dynamic database updates and updates the UI progress bars in real-time.

## Tech Stack

* **Frontend:** React.js, Vite, Tailwind CSS, React Router DOM, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Authentication:** JWT (JSON Web Tokens)

## Visual Showcase

![Registration Page](images/registration_page.png)

*Account Creation & Data Seeding*

This interface captures the user's primary learning track during registration. This initial data point is sent to the MongoDB backend to immediately seed the recommendation engine upon their first login.

![Learner Dashboard](images/learner_dashboard.png)

*Interactive Dashboard & Recommendation Engine*

The active learner dashboard demonstrating the core backend logic. The "Recommended For You" section dynamically filters the database using $in and $nin MongoDB operators to match user interests while explicitly hiding courses they are already enrolled in. The "My Learning" section features interactive modules that trigger PUT requests to update the progress bar in real time.

## Project Structure

```
Online Learning And Course Recommendation Platform
├── client
│   ├── public
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src
│   │   ├── assets
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
├── images
│   ├── learner_dashboard.png
│   └── registration_page.png
├── server
│   ├── middleware
│   │   └── auth.js
│   ├── models
│   │   ├── Course.js
│   │   └── User.js
│   ├── routes
│   │   ├── auth.js
│   │   ├── courses.js
│   │   └── recommendations.js
│   ├── .env.example
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

* Node.js installed
* A local MongoDB instance or a MongoDB Atlas connection string

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "Online Learning And Course Recommendation Platform"

```

### 2. Backend Setup

Navigate to the server directory and install dependencies:

```bash
cd server
npm install

```

Create a `.env` file in the `server` directory using the provided example:

```bash
cp .env.example .env

```

Update the `.env` file with your specific `MONGO_URI` and `JWT_SECRET`.

Start the backend server:

```bash
npm run dev

```

### 3. Frontend Setup

Open a new terminal window, navigate to the client directory, and install dependencies:

```bash
cd client
npm install

```

Start the Vite development server:

```bash
npm run dev

```


## Installation and Setup

### Prerequisites

* Node.js installed
* A local MongoDB instance or a MongoDB Atlas connection string

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "Online Learning And Course Recommendation Platform"

```

### 2. Backend Setup

Navigate to the server directory and install dependencies:

```bash
cd server
npm install

```

Create a `.env` file in the `server` directory using the provided example:

```bash
cp .env.example .env

```

Update the `.env` file with your specific `MONGO_URI` and `JWT_SECRET`.

Start the backend server:

```bash
npm run dev

```

### 3. Frontend Setup

Open a new terminal window, navigate to the client directory, and install dependencies:

```bash
cd client
npm install

```

Start the Vite development server:

```bash
npm run dev

```

### 4. Seeding the Database

To populate the database with initial courses, you can temporarily utilize the POST endpoint at `http://localhost:5000/api/courses` using Postman, or utilize the frontend application to register a user and begin interacting with the platform.

## API Endpoints Overview

**Auth Routes (`/api/auth`)**

* `POST /register` - Register a new user
* `POST /login` - Authenticate user and get token
* `DELETE /me` - Delete current user account

**Course Routes (`/api/courses`)**

* `GET /` - Retrieve all available courses
* `POST /` - Add a new course to the database

**Recommendation Routes (`/api/recommendations`)**

* `GET /` - Get personalized recommendations based on interests
* `GET /enrolled` - Get the current user's enrolled courses and progress
* `POST /enroll` - Enroll the current user in a course
* `PUT /progress` - Update progress percentage for an enrolled course
