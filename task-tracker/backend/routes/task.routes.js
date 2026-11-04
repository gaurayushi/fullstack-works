import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  searchTasks,
  getTaskOverview,
} from "../controllers/task.controller.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createTask);               
router.get("/search/all", protect, searchTasks);
router.get("/overview/all", protect, getTaskOverview);
router.get("/:projectId", protect, getTasks);       
router.put("/:taskId", protect, updateTask);       
router.delete("/:taskId", protect, deleteTask);      

export default router;
