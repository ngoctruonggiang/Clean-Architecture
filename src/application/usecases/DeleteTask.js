/**
 * DeleteTask Use Case
 * Deletes a task by ID
 * 
 * Depends only on Domain and Ports (not on Infrastructure)
 */

const TaskId = require('../../domain/value_objects/TaskId');

class DeleteTask {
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
     * @returns {boolean} true if deleted successfully
     */
    execute(taskIdString) {
        const taskId = new TaskId(taskIdString);
        const task = this.#taskRepository.findById(taskId);

        if (!task) {
            throw new Error(`Task not found: ${taskIdString}`);
        }

        this.#taskRepository.delete(taskId);
        return true;
    }
}

module.exports = DeleteTask;
