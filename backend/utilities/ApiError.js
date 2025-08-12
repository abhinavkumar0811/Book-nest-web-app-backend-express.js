// custom class for error handling
class ApiError extends Error{
    
    constructor(
        statusCode,
        message= 'Something went wrong',
        error = [],
        stack = "" // for debuging

    ){
        super(message)
        this.statusCode = statusCode,
        this.message = message,
        this.data = null,
        this.error = error,
        this.stack = stack,
        this.success = false

    }
}

 // for debugging use stack - not implimented 
 
 export default {ApiError}