/**
 * TaskRepository Port (Interface)
 * Defines the contract for task persistence
 * 
 * Located in APPLICATION layer (Dependency Inversion Principle)
 * Infrastructure layer will implement this interface
 */

class TaskRepository {
    /**
     * Saves a task
     * @param {Task} task 
     */
    save(task) {
        throw new Error('Method not implemented');
    }

    /**
     * Finds a task by ID
     * @param {TaskId} id 
     * @returns {Task|null}
     */
    findById(id) {
        throw new Error('Method not implemented');
    }

    /**
     * Finds all tasks by status
     * @param {string} status 
     * @returns {Task[]}
     */
    findByStatus(status) {
        throw new Error('Method not implemented');
    }

    /**
     * Deletes a task by ID
     * @param {TaskId} id 
     */
    delete(id) {
        throw new Error('Method not implemented');
    }

    /**
     * Gets all tasks
     * @returns {Task[]}
     */
    findAll() {
        throw new Error('Method not implemented');
    }
}

module.exports = TaskRepository;
