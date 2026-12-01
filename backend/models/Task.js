import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
  status: { type: String, enum: ["TODO", "IN PROGRESS", "COMPLETED"], default: "TODO" },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  assignee: String,
  dueDate: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
