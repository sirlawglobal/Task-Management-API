import express from "express";
import taskRoutes from "./routes/task.routes.js";

const app = express();

app.use(express.json());
app.use("/tasks", taskRoutes);

export default app; // <-- export the app for testing

// Optional: only start the server if this file is run directly
if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => console.log("Server running on port 3000"));
}
