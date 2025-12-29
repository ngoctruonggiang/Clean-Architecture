/**
 * HttpTaskRequest DTO
 * Represents incoming HTTP request for task operations
 * 
 * PRESENTATION LAYER
 */

class HttpTaskRequest {
    constructor(body) {
        this.title = body.title;
        this.description = body.description || '';
        this.status = body.status;
    }
}

module.exports = HttpTaskRequest;
