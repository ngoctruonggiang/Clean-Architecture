/**
 * Task Entity
 * Core domain entity with embedded business rules
 * 
 * NO FRAMEWORK DEPENDENCIES - Pure Domain Logic
 */

const TaskId = require('../value_objects/TaskId');
const { TaskStatus, isValidStatus, isValidTransition } = require('../value_objects/TaskStatus');

class Task {
    #id;
    #title;
    #description;
    #status;
    #createdAt;

    /**
     * Creates a new Task
     * @param {TaskId} id 
     * @param {string} title 
     * @param {string} description 
     * @param {string} status 
     * @param {Date} createdAt 
     */
    constructor(id, title, description, status = TaskStatus.TODO, createdAt = new Date()) {
        // Validate id
        if (!(id instanceof TaskId)) {
            throw new Error('Invalid TaskId');
        }

        // Business Rule: title must not be empty
        if (!title || typeof title !== 'string' || title.trim() === '') {
            throw new Error('Task title cannot be empty');
        }

        // Business Rule: only valid statuses allowed
        if (!isValidStatus(status)) {
            throw new Error(`Invalid task status: ${status}`);
        }

        this.#id = id;
        this.#title = title.trim();
        this.#description = description || '';
        this.#status = status;
        this.#createdAt = createdAt;
    }

    // Getters
    getId() {
        return this.#id;
    }

    getTitle() {
        return this.#title;
    }

    getDescription() {
        return this.#description;
    }

    getStatus() {
        return this.#status;
    }

    getCreatedAt() {
        return this.#createdAt;
    }

    /**
     * Updates the task status with business rule validation
     * Business Rule: DONE -> TODO transition is NOT allowed
     * @param {string} newStatus 
     */
    updateStatus(newStatus) {
        if (!isValidStatus(newStatus)) {
            throw new Error(`Invalid task status: ${newStatus}`);
        }

        if (!isValidTransition(this.#status, newStatus)) {
            throw new Error(`Invalid status transition: ${this.#status} -> ${newStatus}`);
        }

        this.#status = newStatus;
    }

    /**
     * Updates the task title
     * @param {string} newTitle 
     */
    updateTitle(newTitle) {
        if (!newTitle || typeof newTitle !== 'string' || newTitle.trim() === '') {
            throw new Error('Task title cannot be empty');
        }
        this.#title = newTitle.trim();
    }

    /**
     * Updates the task description
     * @param {string} newDescription 
     */
    updateDescription(newDescription) {
        this.#description = newDescription || '';
    }

    /**
     * Converts to plain object for serialization
     * @returns {Object}
     */
    toObject() {
        return {
            id: this.#id.getValue(),
            title: this.#title,
            description: this.#description,
            status: this.#status,
            createdAt: this.#createdAt.toISOString()
        };
    }
}

module.exports = Task;
