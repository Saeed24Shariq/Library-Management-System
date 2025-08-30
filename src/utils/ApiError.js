class ApiError extends Error{
    constructor(statusCode, message = "something went wrong") {
        super();
        this.statusCode = statusCode;
        this.message = message;
        this.data = null;
        this.sucess = false;
    }
}

export {ApiError}