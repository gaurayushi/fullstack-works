import Task from "../models/Task.js";
import Project from "../models/Project.js";

const getOwnedProjectIds = async (userId) =>
  Project.find({ user: userId }).distinct("_id");

// Create a new task
export const createTask = async (req, res) => {
  const { title, description, status, projectId, dueDate, priority } = req.body;
  if (!title?.trim() || !projectId || !dueDate) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const project = await Project.findOne({ _id: projectId, user: req.user.id });
    if (!project) {
      return res.status(404).json({ message: "Project not found or unauthorized" });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      status: status || "Todo",
      dueDate,
      priority: priority || "Medium",
      project: projectId,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Error creating task", error: err.message });
  }
};

// Get all tasks for a project
export const getTasks = async (req, res) => {
  const { projectId } = req.params;

  try {
    const project = await Project.findOne({ _id: projectId, user: req.user.id });
    if (!project) {
      return res.status(404).json({ message: "Project not found or unauthorized" });
    }
    const tasks = await Task.find({ project: projectId }).sort({ dueDate: 1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks", error: err.message });
  }
};

// Update a task
export const updateTask = async (req, res) => {
  const { taskId } = req.params;
  const { title, description, status, dueDate, priority } = req.body;

  try {
    const projectIds = await getOwnedProjectIds(req.user.id);
    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, project: { $in: projectIds } },
      { title: title?.trim(), description, status, dueDate, priority },
      { new: true, runValidators: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err.message });
  }
};

// Delete a task
export const deleteTask = async (req, res) => {
  const { taskId } = req.params;

  try {
    const projectIds = await getOwnedProjectIds(req.user.id);
    const deletedTask = await Task.findOneAndDelete({
      _id: taskId,
      project: { $in: projectIds },
    });
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task", error: err.message });
  }
};

export const searchTasks = async (req, res) => {
  try {
    const keyword = String(req.query.q || "").trim();
    if (!keyword) return res.json([]);

    const projectIds = await getOwnedProjectIds(req.user.id);
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matcher = new RegExp(escaped, "i");
    const tasks = await Task.find({
      project: { $in: projectIds },
      $or: [{ title: matcher }, { description: matcher }],
    })
      .populate("project", "name")
      .sort({ dueDate: 1 })
      .limit(50);

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error searching tasks", error: err.message });
  }
};

export const getTaskOverview = async (req, res) => {
  try {
    const projectIds = await getOwnedProjectIds(req.user.id);
    const tasks = await Task.find({ project: { $in: projectIds } })
      .populate("project", "name")
      .sort({ dueDate: 1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error loading task overview", error: err.message });
  }
};
