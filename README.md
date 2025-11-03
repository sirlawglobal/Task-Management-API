
# Task Management API

A simple **Task Management API** built with **TypeScript** and **Express**.  
This API allows you to **create**, **view**, **complete**, and **delete** tasks.

---

## Table of Contents

- [Installation](#installation)  
- [Usage](#usage)  
- [API Endpoints](#api-endpoints)  
- [Folder Structure](#folder-structure)  
- [Technologies](#technologies)  
- [Notes](#notes)  

---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd test
````

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Server runs at: `http://localhost:3000`
Server runs at: `[](https://task-management-api-0mq7.onrender.com)`
---

## Usage

Use a tool like **Postman**, **Thunder Client**, or **curl** to interact with the API endpoints.

---

## API Endpoints

### 1. Create a Task

**POST** `/tasks`

**Request Body (JSON):**

```json
{
  "title": "Finish coding test",
  "description": "Complete the backend challenge"
}
```

**Response:**

```json
{
  "id": "uuid",
  "title": "Finish coding test",
  "description": "Complete the backend challenge",
  "completed": false,
  "createdAt": "2025-11-03T..."
}
```

**Status Codes:**

* `201` Created
* `400` Bad Request (title missing)

---

### 2. Get All Tasks

**GET** `/tasks`

**Optional Query Parameter:**

* `completed=true|false` — filter tasks by completion status

**Response:**

```json
[
  {
    "id": "uuid",
    "title": "Finish coding test",
    "description": "Complete the backend challenge",
    "completed": false,
    "createdAt": "2025-11-03T..."
  }
]
```

---

### 3. Mark Task as Completed

**PATCH** `/tasks/:id/complete`

**URL Parameter:** `id` — Task ID

**Response:**

```json
{
  "id": "uuid",
  "title": "Finish coding test",
  "description": "Complete the backend challenge",
  "completed": true,
  "createdAt": "2025-11-03T..."
}
```

**Status Codes:**

* `200` OK
* `404` Task Not Found

---

### 4. Delete a Task

**DELETE** `/tasks/:id`

**URL Parameter:** `id` — Task ID

**Response:** `204 No Content`

**Status Codes:**

* `204` Deleted
* `404` Task Not Found

---

## Folder Structure

```text
src/
 ├── app.ts
 ├── routes/
 │    └── task.routes.ts
 ├── controllers/
 │    └── task.controller.ts
 ├── models/
 │    └── task.model.ts
 └── utils/
      └── errorHandler.ts
```

---

## Technologies

* Node.js
* TypeScript
* Express
* UUID (for unique task IDs)

---

## Notes

* Tasks are currently stored **in-memory**.
* Optional bonus: integrate **SQLite** or **PostgreSQL** for persistent storage.
* Filter tasks by completion with:

```http
GET /tasks?completed=true
```

---

## Quick Reference Table

| Method | Endpoint              | Description                                            |
| ------ | --------------------- | ------------------------------------------------------ |
| POST   | `/tasks`              | Create a new task                                      |
| GET    | `/tasks`              | Get all tasks (optionally filter by `?completed=true`) |
| PATCH  | `/tasks/:id/complete` | Mark task as completed                                 |
| DELETE | `/tasks/:id`          | Delete a task                                          |


