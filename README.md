# Personal Task Manager System

> A Clean Architecture Practice Lab - SE214

A **Personal Task Manager** built following Uncle Bob's Clean Architecture principles. This project demonstrates proper separation of concerns through four distinct layers: Domain, Application, Infrastructure, and Presentation.

## ✨ Features

- ✅ Create new tasks with title and description
- ✅ Update task status (TODO → DOING → DONE)
- ✅ View tasks filtered by status
- ✅ Delete tasks
- ✅ Simple web UI interface
- ✅ RESTful API

## 🏗️ Architecture

```
┌────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                       │
│              (Controllers, Views, HTTP DTOs)                │
├────────────────────────────────────────────────────────────┤
│                    APPLICATION LAYER                        │
│            (Use Cases, Ports, Application DTOs)             │
├────────────────────────────────────────────────────────────┤
│                      DOMAIN LAYER                           │
│               (Entities, Value Objects)                     │
├────────────────────────────────────────────────────────────┤
│                   INFRASTRUCTURE LAYER                      │
│              (Repositories, Persistence)                    │
└────────────────────────────────────────────────────────────┘
```

### Layer Responsibilities

| Layer | Purpose | Dependencies |
|-------|---------|--------------|
| **Domain** | Business rules & entities | None |
| **Application** | Use cases & orchestration | Domain only |
| **Infrastructure** | Data persistence | Application |
| **Presentation** | HTTP interface & UI | Application |

## 📁 Project Structure

```
src/
├── domain/
│   ├── entities/          # Task entity
│   └── value_objects/     # TaskId, TaskStatus
├── application/
│   ├── usecases/          # CreateTask, UpdateTaskStatus, GetTasksByStatus, DeleteTask
│   ├── ports/             # TaskRepository interface
│   └── dto/               # Application DTOs
├── infrastructure/
│   ├── repositories/      # InMemoryTaskRepository
│   └── persistence/       # InMemoryStorage
├── presentation/
│   ├── controllers/       # TaskController (REST API)
│   ├── dto/               # HTTP request DTOs
│   └── views/             # Web UI (index.html)
└── app.js                 # Application entry point
```

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Storage:** In-memory
- **ID Generation:** UUID

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd SE214-Lab1-CLeanArchitecture

# Install dependencies
npm install
```

### Running the Application

```bash
# Start the server
npm start

# Or for development
npm run dev
```

The server will start at `http://localhost:3000`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks?status={status}` | Get tasks by status |
| `PUT` | `/api/tasks/:id/status` | Update task status |
| `DELETE` | `/api/tasks/:id` | Delete a task |

### Example Requests

**Create a Task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Clean Architecture", "description": "Study Uncle Bob book"}'
```

**Get Tasks by Status:**
```bash
curl http://localhost:3000/api/tasks?status=TODO
```

**Update Task Status:**
```bash
curl -X PUT http://localhost:3000/api/tasks/{id}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "DOING"}'
```

**Delete a Task:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/{id}
```

## 📋 Business Rules

1. **Task title cannot be empty** - Tasks must have a valid title
2. **Status transitions are controlled:**
   - TODO → DOING ✅
   - DOING → DONE ✅
   - DONE → TODO ❌ (Forbidden)
3. **Valid status values:** `TODO`, `DOING`, `DONE`

## 📖 Documentation

- [Architecture Diagram](docs/architecture_diagram.md) - Visual representation of the Clean Architecture
- [Report](docs/report.md) - Detailed analysis of the implementation

## 🎯 Clean Architecture Principles Applied

- ✅ **Dependency Rule** - Dependencies only point inward
- ✅ **Framework Independence** - Domain is free from Express.js
- ✅ **Testability** - Business logic isolated in pure functions
- ✅ **UI Independence** - Easy to swap web UI with CLI or mobile
- ✅ **Database Independence** - In-memory can be swapped with any DB

## 📄 License

ISC

## 📚 References

1. Martin, R. C. (2017). *Clean Architecture: A Craftsman's Guide to Software Structure and Design*
2. Martin, R. C. (2012). *The Clean Architecture* - [blog.cleancoder.com](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
