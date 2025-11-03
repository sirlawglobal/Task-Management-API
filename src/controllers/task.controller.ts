import type { Request, Response } from "express";
import { v4 as uuid } from "uuid";
// import { Task } from "../models/task.model";
import type { Task } from "../models/task.model.js";


let tasks: Task[] = []; // in-memory store

export const createTask = async (req: Request, res: Response) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "title is required" });

  const newTask: Task = {
    id: uuid(),
    title,
    description,
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);
  return res.status(201).json(newTask);
};

export const getTasks = async (req: Request, res: Response) => {
  const { completed } = req.query;

  if (completed !== undefined) {
    const status = completed === "true";
    const filtered = tasks.filter(t => t.completed === status);
    return res.json(filtered);
  }

  return res.json(tasks);
};

export const completeTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const task = tasks.find(t => t.id === id);

  if (!task) return res.status(404).json({ error: "task not found" });

  task.completed = true;
  return res.json(task);
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const exists = tasks.some(t => t.id === id);

  if (!exists) return res.status(404).json({ error: "task not found" });

  tasks = tasks.filter(t => t.id !== id);
  return res.status(204).send();
};
