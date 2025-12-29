/**
 * UpdateTaskStatus Use Case
 * Updates the status of an existing task
 * 
 * Depends only on Domain and Ports (not on Infrastructure)
 */

const TaskId = require('../../domain/value_objects/TaskId');
const TaskResponse = require('../dto/TaskResponse');

class UpdateTaskStatus {
    #taskRepository;

    /**
     * @param {TaskRepository} taskRepository 
     */
    constructor(taskRepository) {
        this.#taskRepository = taskRepository;
    }

    /**
     * Executes the use case
     * @param {string} taskIdString 
     * @param {string} newStatus 
     * @returns {TaskResponse}
     */
    execute(taskIdString, newStatus) {
        const taskId = new TaskId(taskIdString);
        const task = this.#taskRepository.findById(taskId);

        if (!task) {
            throw new Error(`Task not found: ${taskIdString}`);
        }

        // Business rule validation happens inside the entity
        task.updateStatus(newStatus);

        this.#taskRepository.save(task);

        return TaskResponse.fromTask(task);
    }
}

module.exports = UpdateTaskStatus;
