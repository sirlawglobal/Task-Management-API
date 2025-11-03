import { Router } from "express";
import { createTask, getTasks, completeTask, deleteTask } from "../controllers/task.controller.js";

const router = Router();

router.post("/", createTask);
router.get("/", getTasks);
router.patch("/:id/complete", completeTask);
router.delete("/:id", deleteTask);

export default router;
