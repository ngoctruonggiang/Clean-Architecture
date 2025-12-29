/**
 * TaskResponse DTO
 * Output data for task queries
 */

class TaskResponse {
    constructor(id, title, description, status, createdAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
        this.createdAt = createdAt;
    }

    /**
     * Creates a TaskResponse from a Task entity
     * @param {Task} task 
     * @returns {TaskResponse}
     */
    static fromTask(task) {
        return new TaskResponse(
            task.getId().getValue(),
            task.getTitle(),
            task.getDescription(),
            task.getStatus(),
            task.getCreatedAt().toISOString()
        );
    }
}

module.exports = TaskResponse;
