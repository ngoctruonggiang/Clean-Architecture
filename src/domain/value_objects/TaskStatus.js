/**
 * TaskStatus Value Object
 * Represents the possible states of a task
 * 
 * NO FRAMEWORK DEPENDENCIES - Pure Domain Logic
 */

const TaskStatus = Object.freeze({
    TODO: 'TODO',
    DOING: 'DOING',
    DONE: 'DONE'
});

/**
 * Validates if a status value is valid
 * @param {string} status 
 * @returns {boolean}
 */
function isValidStatus(status) {
    return Object.values(TaskStatus).includes(status);
}

/**
 * Validates if a status transition is allowed
 * Business Rule: DONE -> TODO is NOT allowed
 * @param {string} fromStatus 
 * @param {string} toStatus 
 * @returns {boolean}
 */
function isValidTransition(fromStatus, toStatus) {
    if (!isValidStatus(fromStatus) || !isValidStatus(toStatus)) {
        return false;
    }
    
    // DONE -> TODO is not allowed
    if (fromStatus === TaskStatus.DONE && toStatus === TaskStatus.TODO) {
        return false;
    }
    
    return true;
}

module.exports = {
    TaskStatus,
    isValidStatus,
    isValidTransition
};
