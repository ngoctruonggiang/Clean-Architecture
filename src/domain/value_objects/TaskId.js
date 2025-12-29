/**
 * TaskId Value Object
 * Represents a unique identifier for a Task
 * 
 * NO FRAMEWORK DEPENDENCIES - Pure Domain Logic
 */

class TaskId {
    #value;

    /**
     * @param {string} value - UUID string
     */
    constructor(value) {
        if (!value || typeof value !== 'string' || value.trim() === '') {
            throw new Error('TaskId cannot be empty');
        }
        this.#value = value;
    }

    /**
     * Gets the ID value
     * @returns {string}
     */
    getValue() {
        return this.#value;
    }

    /**
     * Checks equality with another TaskId
     * @param {TaskId} other 
     * @returns {boolean}
     */
    equals(other) {
        if (!(other instanceof TaskId)) {
            return false;
        }
        return this.#value === other.getValue();
    }

    /**
     * Returns string representation
     * @returns {string}
     */
    toString() {
        return this.#value;
    }
}

module.exports = TaskId;
