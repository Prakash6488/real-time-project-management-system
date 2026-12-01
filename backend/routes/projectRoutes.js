import express from "express";
import Project from "../models/Project.js";
import User from "../models/User.js";
import Task from "../models/Task.js";
import { createActivity } from "../utils/createActivity.js";

const router = express.Router();

async function getProject(id) {
  return Project.findById(id).populate("owner", "name email avatar").populate("members", "name email avatar");
}

router.get("/", async (req, res) => {
  const projects = await Project.find({
    $or: [{ owner: req.user._id }, { members: req.user._id }]
  }).populate("owner", "name email avatar").populate("members", "name email avatar").sort({ createdAt: -1 });

  res.json(projects);
});

router.post("/", async (req, res) => {
  try {
    const project = await Project.create({
      name: req.body.name,
      description: req.body.description,
      status: req.body.status || "Planning",
      owner: req.user._id,
      members: [req.user._id]
    });

    const savedProject = await getProject(project._id);
    await createActivity(req.user, "created project " + project.name, project._id);

    global.io.emit("projectCreated", savedProject);
    res.status(201).json(savedProject);
  } catch (error) {
    res.status(400).json({ message: "Could not create project." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, $or: [{ owner: req.user._id }, { members: req.user._id }] },
      { name: req.body.name, description: req.body.description, status: req.body.status },
      { new: true, runValidators: true }
    ).populate("owner", "name email avatar").populate("members", "name email avatar");

    if (!project) return res.status(404).json({ message: "Project not found." });

    await createActivity(req.user, "updated project " + project.name, project._id);
    global.io.emit("projectUpdated", project);
    res.json(project);
  } catch (error) {
    res.status(400).json({ message: "Could not update project." });
  }
});

router.delete("/:id", async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.id,
    $or: [{ owner: req.user._id }, { members: req.user._id }]
  });

  if (!project) return res.status(404).json({ message: "Project not found." });

  await Project.findByIdAndDelete(project._id);
  await Task.deleteMany({ projectId: project._id });
  await createActivity(req.user, "deleted project " + project.name);

  global.io.emit("projectDeleted", String(project._id));
  res.json({ message: "Project deleted." });
});

router.post("/:id/members", async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });
  if (!project) return res.status(404).json({ message: "Project not found or you are not the owner." });

  const member = await User.findById(req.body.memberId).select("-password");
  if (!member) return res.status(404).json({ message: "Member not found." });

  if (!project.members.includes(member._id)) project.members.push(member._id);
  await project.save();

  const savedProject = await getProject(project._id);
  await createActivity(req.user, "added " + member.name + " to " + project.name, project._id);
  global.io.emit("projectUpdated", savedProject);
  res.json(savedProject);
});

router.delete("/:id/members/:memberId", async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });
  if (!project) return res.status(404).json({ message: "Project not found or you are not the owner." });

  project.members = project.members.filter(id => String(id) !== req.params.memberId);
  await project.save();

  const savedProject = await getProject(project._id);
  await createActivity(req.user, "removed a member from " + project.name, project._id);
  global.io.emit("projectUpdated", savedProject);
  res.json(savedProject);
});

export default router;
