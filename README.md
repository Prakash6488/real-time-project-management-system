# Real-Time Project Management System

A full-stack project and task management application that helps teams manage projects, organize tasks, and collaborate through real-time updates.

## 🚀 Features

- User Registration and Login
- Secure Password Hashing and JWT Authentication
- Protected Routes
- Create, View, Update and Delete Projects
- Create and Manage Tasks
- Task Status Management:
  - TODO
  - IN PROGRESS
  - COMPLETED
- Task Priority and Due Dates
- Project Member Management
- Search and Filter Functionality
- Real-Time Communication using Socket.IO
- Online User Status
- Activity Feed
- Responsive User Interface
- Interactive UI with CSS Animations and Transitions

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- CSS
- Axios
- Socket.IO Client

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Socket.IO

## 📁 Project Structure

```text
Real-Time-Project-Management-System/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the Application

Frontend: http://localhost:5173

Backend: http://localhost:5000

Make sure MongoDB is running before starting the backend.

## 🗄️ Database

The application uses MongoDB with Mongoose for database operations.

Main data collections include:

- Users
- Projects
- Tasks
- Activities

## 🔐 Environment Variables

For security reasons, actual `.env` files are not included in this repository.

Create your own environment files using the examples above.

## 👨‍💻 Author

**Prakash Kumar**

Full Stack Developer

GitHub: Add your GitHub profile URL here

## 📌 Project Purpose

This project was developed as part of a Full Stack Developer technical assessment to demonstrate frontend development, backend API development, database integration, authentication, and real-time application functionality.
