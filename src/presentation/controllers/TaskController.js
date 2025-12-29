/**
 * TaskController
 * REST API controller for task operations
 * 
 * PRESENTATION LAYER - Thin controller, no business logic
 * Only: receives requests, maps DTOs, invokes use cases
 */

const express = require('express');
const CreateTaskRequest = require('../../application/dto/CreateTaskRequest');
const HttpTaskRequest = require('../dto/HttpTaskRequest');

class TaskController {
    #router;
    #createTask;
    #updateTaskStatus;
    #getTasksByStatus;
    #deleteTask;

    /**
     * @param {CreateTask} createTask 
     * @param {UpdateTaskStatus} updateTaskStatus 
     * @param {GetTasksByStatus} getTasksByStatus 
     * @param {DeleteTask} deleteTask 
     */
    constructor(createTask, updateTaskStatus, getTasksByStatus, deleteTask) {
        this.#createTask = createTask;
        this.#updateTaskStatus = updateTaskStatus;
        this.#getTasksByStatus = getTasksByStatus;
        this.#deleteTask = deleteTask;
        this.#router = express.Router();
        this.#initRoutes();
    }

    #initRoutes() {
        // POST /tasks - Create a new task
        this.#router.post('/', (req, res) => {
            try {
                const httpRequest = new HttpTaskRequest(req.body);
                const request = new CreateTaskRequest(httpRequest.title, httpRequest.description);
                const response = this.#createTask.execute(request);
                res.status(201).json(response);
            } catch (error) {
                res.status(400).json({ error: error.message });
            }
        });

        // GET /tasks - Get tasks (optionally filtered by status)
        this.#router.get('/', (req, res) => {
            try {
                const status = req.query.status || null;
                const response = this.#getTasksByStatus.execute(status);
                res.json(response);
            } catch (error) {
                res.status(400).json({ error: error.message });
            }
        });

        // PATCH /tasks/:id/status - Update task status
        this.#router.patch('/:id/status', (req, res) => {
            try {
                const taskId = req.params.id;
                const httpRequest = new HttpTaskRequest(req.body);
                const response = this.#updateTaskStatus.execute(taskId, httpRequest.status);
                res.json(response);
            } catch (error) {
                if (error.message.includes('not found')) {
                    res.status(404).json({ error: error.message });
                } else {
                    res.status(400).json({ error: error.message });
                }
            }
        });

        // DELETE /tasks/:id - Delete a task
        this.#router.delete('/:id', (req, res) => {
            try {
                const taskId = req.params.id;
                this.#deleteTask.execute(taskId);
                res.status(204).send();
            } catch (error) {
                if (error.message.includes('not found')) {
                    res.status(404).json({ error: error.message });
                } else {
                    res.status(400).json({ error: error.message });
                }
            }
        });
    }

    getRouter() {
        return this.#router;
    }
}

module.exports = TaskController;
