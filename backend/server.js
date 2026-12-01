import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import { protect } from "./middleware/auth.js";
import jwt from "jsonwebtoken";
import User from "./models/User.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors({
  origin: [
    "https://real-time-project-management-system-black.vercel.app",
    "https://real-time-project-management-system-seven.vercel.app"
  ],
  credentials: true
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("TaskFlow API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", protect, projectRoutes);
app.use("/api/tasks", protect, taskRoutes);
app.use("/api/activities", protect, activityRoutes);
app.use("/api/team", protect, teamRoutes);

const io = new Server(server, {
  cors: {
    origin: [
      "https://real-time-project-management-system-black.vercel.app",
      "https://real-time-project-management-system-seven.vercel.app"
    ],
    methods: ["GET", "POST"],
    credentials: true
  }
});

global.io = io;

const onlineUsers = [];
const userConnections = {};

io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) return next(new Error("User not found"));
    socket.user = user;
    next();
  } catch (error) {
    next(new Error("Socket login failed"));
  }
});

io.on("connection", socket => {
  const user = socket.user;

  const userId = String(user._id);

  if (!userConnections[userId]) {
    userConnections[userId] = 0;

    onlineUsers.push({
      id: userId,
      name: user.name,
      email: user.email,
      avatar: user.avatar
    });
  }

  userConnections[userId] = userConnections[userId] + 1;
  io.emit("onlineUsers", onlineUsers);

  socket.on("disconnect", () => {
    userConnections[userId] = userConnections[userId] - 1;

    if (userConnections[userId] <= 0) {
      delete userConnections[userId];

      const index = onlineUsers.findIndex(item => item.id === userId);
      if (index !== -1) onlineUsers.splice(index, 1);
    }

    io.emit("onlineUsers", onlineUsers);
  });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log("Server running on port " + PORT);
  });
}).catch(error => {
  console.log("Database connection failed:", error.message);
});
