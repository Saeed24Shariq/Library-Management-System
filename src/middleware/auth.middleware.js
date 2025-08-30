import {asyncHandler} from "./../utils/asyncHandler.js";
import {User} from "./../models/user.model.js";
import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";

const authentication = asyncHandler(async(req, res, next) => {
    try {
        const incommingToken = req?.cookies?.accessToken || req?.header("Authorization").replace("Bearer", "");
    
        if(!incommingToken){
            throw new ApiError(400, "Unauthorized Access");
        }
    
        const decoded = jwt.decode(incommingToken, process.env.ACCESS_TOKEN_SECRET);
    
        if(!decoded){
            throw new ApiError(400, "Invalid Token");
        }
    
        const user = await User.findById(decoded._id);
    
        if(!user){
            throw new ApiError(400, "Unauthorized User");
        }
    
        req.user = user;

        next();
    } catch (error) {
        console.log(error);
        next(error);
    }
})

export {authentication};
