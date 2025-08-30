const asyncHandler = (requetsHandler) => {
    try {
        return(req, res, next) => {
            
            Promise
            .resolve(requetsHandler(req, res, next))
            .catch((error) => {
                next(error)
            })
        }
    } catch (error) {
        console.log(error);
        next(error);
    }
}


export {asyncHandler}