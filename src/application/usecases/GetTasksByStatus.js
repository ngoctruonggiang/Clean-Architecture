/**
 * GetTasksByStatus Use Case
 * Retrieves tasks filtered by status
 * 
 * Depends only on Domain and Ports (not on Infrastructure)
 */

const { isValidStatus } = require('../../domain/value_objects/TaskStatus');
const TaskResponse = require('../dto/TaskResponse');

class GetTasksByStatus {
    #taskRepository;

    /**
     * @param {TaskRepository} taskRepository 
     */
    constructor(taskRepository) {
        this.#taskRepository = taskRepository;
    }

    /**
     * Executes the use case
     * @param {string|null} status - If null, returns all tasks
     * @returns {TaskResponse[]}
     */
    execute(status = null) {
        let tasks;

        if (status) {
            if (!isValidStatus(status)) {
                throw new Error(`Invalid status: ${status}`);
            }
            tasks = this.#taskRepository.findByStatus(status);
        } else {
            tasks = this.#taskRepository.findAll();
        }

        return tasks.map(task => TaskResponse.fromTask(task));
    }
}

module.exports = GetTasksByStatus;
