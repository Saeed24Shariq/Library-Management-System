import {User} from "./../models/user.model.js";
import { ApiError } from "./ApiError.js";

const accessRefreshTokenGenertion = async (userId) => {
    const user = await User.findById(userId);

    if(!user){
        throw new ApiError(400, "Invalid User Id");
    }

    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();

    if(!accessToken){
        throw new ApiError(500, "Failed to create Refresh and Access Token");
    }
    else if(!refreshToken){
        throw new ApiError(500, "Failed to create Refresh and Access Token");
    }

    return {accessToken, refreshToken};
}



export {accessRefreshTokenGenertion};