import request from "supertest";
import app from "../app.js";

describe("Tasks API", () => {
  let taskId: string = "";

  it("should create a task", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "first task", description: "demo" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    taskId = res.body.id;
  });

  it("should get all tasks", async () => {
    const res = await request(app).get("/tasks");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should complete a task", async () => {
    const res = await request(app).patch(`/tasks/${taskId}/complete`);
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  it("should delete a task", async () => {
    const res = await request(app).delete(`/tasks/${taskId}`);
    expect(res.status).toBe(204);
  });
});
