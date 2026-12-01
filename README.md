# TaskFlow – Full Stack Project Management System

This project is built for the project/task management assessment.

## Main features

- User registration and login with hashed passwords and JWT authentication
- Protected backend APIs
- Create, view, edit and delete projects
- Project members management
- Create, view, edit and delete tasks
- Kanban task statuses: TODO, IN PROGRESS and COMPLETED
- Task priority, assignee and due date
- Search and project filtering
- Activity feed stored in MongoDB
- Socket.IO events for project/task changes
- Online user presence
- Responsive React frontend

## Folder structure

```text
TaskFlow_Full_Stack/
  frontend/
    src/
      components/
      context/
      pages/
      services/
  backend/
    config/
    middleware/
    models/
    routes/
    utils/
    server.js
```

## Requirements

Install:
- Node.js LTS
- MongoDB Community Server (or use MongoDB Atlas)
- VS Code

## Step 1: Start MongoDB

If MongoDB Community Server is installed locally, make sure the MongoDB service is running.

## Step 2: Start backend

Open a terminal:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and keep local MongoDB URL, or replace it with your MongoDB Atlas connection string.

```bash
npm run dev
```

Backend URL: http://localhost:5000

## Step 3: Start frontend

Open another terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`.

```bash
npm run dev
```

Frontend URL: http://localhost:5173

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/projects | List user's projects |
| POST | /api/projects | Create project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project and its tasks |
| POST | /api/projects/:id/members | Add project member |
| DELETE | /api/projects/:id/members/:memberId | Remove project member |
| GET | /api/tasks | List tasks in user's projects |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/activities | Activity feed |
| GET | /api/team | List workspace users |

All endpoints except register/login require:

```text
Authorization: Bearer YOUR_TOKEN
```

## Socket.IO events

Server emits:
- `onlineUsers`
- `projectCreated`
- `projectUpdated`
- `projectDeleted`
- `taskCreated`
- `taskUpdated`
- `taskDeleted`
- `activityCreated`

Frontend connects using the JWT token and receives live events.

## Important notes

- Do not upload `.env` to GitHub.
- Use a long random JWT_SECRET in deployment.
- Configure CLIENT_URL to your deployed frontend URL.
- For production, add stricter role-based access, pagination, validation and rate limiting.
- This is an educational assessment implementation, not a security-audited production service.
