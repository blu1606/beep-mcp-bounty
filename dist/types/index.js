/**
 * Base error class, use this to throw errors in tools.
 */
export class McpServerError {
    message;
    statusCode;
    constructor(message, statusCode = 500) {
        this.message = message;
        this.statusCode = statusCode;
    }
}
