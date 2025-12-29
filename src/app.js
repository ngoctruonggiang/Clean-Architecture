/**
 * Application Entry Point
 * Sets up dependency injection and starts the server
 */

const express = require('express');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Infrastructure
const InMemoryTaskRepository = require('./infrastructure/repositories/InMemoryTaskRepository');

// Use Cases
const CreateTask = require('./application/usecases/CreateTask');
const UpdateTaskStatus = require('./application/usecases/UpdateTaskStatus');
const GetTasksByStatus = require('./application/usecases/GetTasksByStatus');
const DeleteTask = require('./application/usecases/DeleteTask');

// Presentation
const TaskController = require('./presentation/controllers/TaskController');

// ============================================
// Dependency Injection (Composition Root)
// ============================================

// Infrastructure layer
const taskRepository = new InMemoryTaskRepository();

// Application layer (Use Cases)
const createTask = new CreateTask(taskRepository, uuidv4);
const updateTaskStatus = new UpdateTaskStatus(taskRepository);
const getTasksByStatus = new GetTasksByStatus(taskRepository);
const deleteTask = new DeleteTask(taskRepository);

// Presentation layer
const taskController = new TaskController(
    createTask,
    updateTaskStatus,
    getTasksByStatus,
    deleteTask
);

// ============================================
// Express App Setup
// ============================================

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/tasks', taskController.getRouter());

// Serve HTML UI
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'presentation/views/index.html'));
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║     Personal Task Manager - Clean Architecture           ║
╠══════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:${PORT}               ║
╠══════════════════════════════════════════════════════════╣
║  Endpoints:                                              ║
║    POST   /tasks           - Create a new task           ║
║    GET    /tasks           - Get all tasks               ║
║    GET    /tasks?status=X  - Get tasks by status         ║
║    PATCH  /tasks/:id/status - Update task status         ║
║    DELETE /tasks/:id       - Delete a task               ║
╠══════════════════════════════════════════════════════════╣
║  Valid statuses: TODO, DOING, DONE                       ║
╚══════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;
