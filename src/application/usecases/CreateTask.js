/**
 * CreateTask Use Case
 * Creates a new task with TODO status
 * 
 * Depends only on Domain and Ports (not on Infrastructure)
 */

const Task = require('../../domain/entities/Task');
const TaskId = require('../../domain/value_objects/TaskId');
const { TaskStatus } = require('../../domain/value_objects/TaskStatus');
const TaskResponse = require('../dto/TaskResponse');

class CreateTask {
    #taskRepository;
    #idGenerator;

    /**
     * @param {TaskRepository} taskRepository 
     * @param {Function} idGenerator - Function that generates unique IDs
     */
    constructor(taskRepository, idGenerator) {
        this.#taskRepository = taskRepository;
        this.#idGenerator = idGenerator;
    }

    /**
     * Executes the use case
     * @param {CreateTaskRequest} request 
     * @returns {TaskResponse}
     */
    execute(request) {
        const taskId = new TaskId(this.#idGenerator());

        const task = new Task(
            taskId,
            request.title,
            request.description,
            TaskStatus.TODO,
            new Date()
        );

        this.#taskRepository.save(task);

        return TaskResponse.fromTask(task);
    }
}

module.exports = CreateTask;
