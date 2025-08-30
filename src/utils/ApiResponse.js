class ApiResponse{
    constructor(statusCode, message = "All Right", data){
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
        this.sucess = true;
    }
}

export {ApiResponse}