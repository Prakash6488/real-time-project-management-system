import express from "express";
import Task from "../models/Task.js";
import Project from "../models/Project.js";
import { createActivity } from "../utils/createActivity.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const projects = await Project.find({
    $or: [{ owner: req.user._id }, { members: req.user._id }]
  }).select("_id");

  const projectIds = projects.map(project => project._id);
  const tasks = await Task.find({ projectId: { $in: projectIds } }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.body.projectId,
      $or: [{ owner: req.user._id }, { members: req.user._id }]
    });

    if (!project) return res.status(404).json({ message: "Project not found." });

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      projectId: req.body.projectId,
      status: req.body.status,
      priority: req.body.priority,
      assignee: req.body.assignee,
      dueDate: req.body.dueDate,
      createdBy: req.user._id
    });

    await createActivity(req.user, "created task " + task.title, project._id);
    global.io.emit("taskCreated", task);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: "Could not create task." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found." });

    const project = await Project.findOne({
      _id: task.projectId,
      $or: [{ owner: req.user._id }, { members: req.user._id }]
    });
    if (!project) return res.status(403).json({ message: "You cannot edit this task." });

    task.title = req.body.title;
    task.description = req.body.description;
    task.status = req.body.status;
    task.priority = req.body.priority;
    task.assignee = req.body.assignee;
    task.dueDate = req.body.dueDate;
    await task.save();

    await createActivity(req.user, "updated task " + task.title, project._id);
    global.io.emit("taskUpdated", task);
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: "Could not update task." });
  }
});

router.delete("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found." });

  const project = await Project.findOne({
    _id: task.projectId,
    $or: [{ owner: req.user._id }, { members: req.user._id }]
  });
  if (!project) return res.status(403).json({ message: "You cannot delete this task." });

  await Task.findByIdAndDelete(task._id);
  await createActivity(req.user, "deleted task " + task.title, project._id);
  global.io.emit("taskDeleted", String(task._id));
  res.json({ message: "Task deleted." });
});

export default router;
