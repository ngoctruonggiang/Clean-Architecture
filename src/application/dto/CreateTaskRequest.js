/**
 * CreateTaskRequest DTO
 * Input data for creating a new task
 */

class CreateTaskRequest {
    constructor(title, description = '') {
        this.title = title;
        this.description = description;
    }
}

module.exports = CreateTaskRequest;
