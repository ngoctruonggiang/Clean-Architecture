/**
 * InMemoryStorage
 * In-memory data storage implementation
 * 
 * INFRASTRUCTURE LAYER - Persistence mechanism
 */

class InMemoryStorage {
    #data;

    constructor() {
        this.#data = new Map();
    }

    /**
     * Stores an item with the given key
     * @param {string} key 
     * @param {any} value 
     */
    set(key, value) {
        this.#data.set(key, value);
    }

    /**
     * Retrieves an item by key
     * @param {string} key 
     * @returns {any|undefined}
     */
    get(key) {
        return this.#data.get(key);
    }

    /**
     * Checks if key exists
     * @param {string} key 
     * @returns {boolean}
     */
    has(key) {
        return this.#data.has(key);
    }

    /**
     * Deletes an item by key
     * @param {string} key 
     * @returns {boolean}
     */
    delete(key) {
        return this.#data.delete(key);
    }

    /**
     * Gets all values
     * @returns {any[]}
     */
    getAll() {
        return Array.from(this.#data.values());
    }

    /**
     * Clears all data
     */
    clear() {
        this.#data.clear();
    }
}

module.exports = InMemoryStorage;
