
const validation = (schema) =>{
    return(req, res, next) =>{
console.log("Request body in validation middleware:", req.body);
        const {error , value} = schema.validate(
            req.body,
            {
                abortEarly: false, // it print all the error
                allowUnknown: true // allow all the extra field (eg- avatar/resume)
            }
        );

        if(error){
            return res.status(400)
            .json({
                success: false,
                errors: error.details.map(err => err.message)
            });
        }

        req.body = value;
        next();
    };
};

export {validation}