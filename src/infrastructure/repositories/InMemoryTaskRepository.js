/**
 * InMemoryTaskRepository
 * Implements TaskRepository using in-memory storage
 * 
 * INFRASTRUCTURE LAYER - May use frameworks
 */

const TaskRepository = require('../../application/ports/TaskRepository');
const InMemoryStorage = require('../persistence/InMemoryStorage');

class InMemoryTaskRepository extends TaskRepository {
    #storage;

    constructor() {
        super();
        this.#storage = new InMemoryStorage();
    }

    /**
     * Saves a task (create or update)
     * @param {Task} task 
     */
    save(task) {
        this.#storage.set(task.getId().getValue(), task);
    }

    /**
     * Finds a task by ID
     * @param {TaskId} id 
     * @returns {Task|null}
     */
    findById(id) {
        return this.#storage.get(id.getValue()) || null;
    }

    /**
     * Finds all tasks by status
     * @param {string} status 
     * @returns {Task[]}
     */
    findByStatus(status) {
        return this.#storage.getAll().filter(task => task.getStatus() === status);
    }

    /**
     * Deletes a task by ID
     * @param {TaskId} id 
     */
    delete(id) {
        this.#storage.delete(id.getValue());
    }

    /**
     * Gets all tasks
     * @returns {Task[]}
     */
    findAll() {
        return this.#storage.getAll();
    }
}

module.exports = InMemoryTaskRepository;
