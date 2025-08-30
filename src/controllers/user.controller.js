import {asyncHandler} from "./../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import {User} from "./../models/user.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import bcrypt from "bcrypt";
import {accessRefreshTokenGenertion} from "../utils/AccessRefreshTokenGeneration.js"
import { optionsAccessToken, optionsRefresshToken } from "../constants.js";
import jwt from "jsonwebtoken"

const registerUser = asyncHandler(async (req, res) => {
    try {
        // data from fronend
        const {username, fullname, email, password} = req.body;
        // user exits or not
        const userExist = await User.findOne({username: username});
    
        if(userExist){
            throw new ApiError(401, "User Already Exist")
        }
    
        if(username === "" || fullname === "" || email === "" || password === ""){
            throw new ApiError(400, "Fields are not filled properly"); 
        }
        // email check
        if(!email.includes("@")){
            throw new ApiError(400, "Email do not contain \"@\"");
        }
    
        // password Check
        if(password.length <= 8){
            throw new ApiError(400, "Password Must be more than 8 characters")
        }
    
    
        const user = await User.create({
            username: username.toLowerCase(),
            fullname: fullname.toLowerCase(),
            email: email,
            password: password
        });
    
        if(!user){
            throw new ApiError(500, "Something went Wrong in Creating the User!!!");
        }
    
        return res.status(201)
                    .json(
                        new ApiResponse(201, "User Registered Sucessfully")
                    );
    } catch (error) {
        console.log(error);
    }
})


const loginUser = asyncHandler(async (req, res) => {
    try {
        // data from fronend
        const {email, password} = req.body;
        // data exist or not
        if(!email || !password){
            throw new ApiError(400, "Email and Passowrd is required");
        }
        // email
        const user = await User.findOne({email: email});
    
        if(!user){
            throw new ApiError("User is not Regestered");
        }
    
        if(user.email !== email && !isPasswordCorrect()){
            throw new ApiError(400, "Invalid Credentials");
        }
    
        const {accessToken, refreshToken} = await accessRefreshTokenGenertion(user._id);
    
        if(!accessToken){
            throw new ApiError(500, "Something went wrong in Access Token");
        }
        else if(!refreshToken){
            throw new ApiError(500, "Something went wrong in Refresh Token");
        }
    
        user.refreshToken = refreshToken;
        user.save(
            {
                validationBeforeSave: false
            }, 
            {
                new: true
            }
        );
    
        return res.status(200)
                    .cookie("accessToken", accessToken, optionsAccessToken)
                    .cookie("refreshToken", refreshToken, optionsRefresshToken)
                    .json(
                        new ApiResponse(200, "User Logined Sucessfully")
                    );
    
    } catch (error) {
        console.log(error);
    }
})

const logoutUser = asyncHandler(async (req, res) => {
    try {
        const user = req?.user;
        // clearing the database value of the refreshToken
        user.refreshToken = undefined;
        user.save(
            {
                validateBeforeSave: false
            },
            {
                new: true
            }
        )
        if((user.refreshToken !== undefined)){
            throw new ApiError(500, "Something went wrong in setting the refresh Token");
        }
    
        res.status(200)
            .clearCookie("accessToken", optionsAccessToken)
            .clearCookie("refreshToken", optionsRefresshToken)
            .json(
                new ApiResponse(200, "User Logout Successfully")
            )
    } catch (error) {
        console.log(error);
    }
})

const tokenReGenration = asyncHandler(async (req, res) =>{
    try {
        const refreshIncomingToken = req?.cookies?.refreshToken || req?.header("Authorization")?.replace("Bearer", "");
        if(!refreshIncomingToken){
            throw new ApiError(400, "Invalid Authorization");
        }
        const decoded = jwt.decode(refreshIncomingToken, optionsRefresshToken);
        if(!decoded){
            throw new ApiError(400, "Invalid Authorization");
        }
    
        const {accessToken, refreshToken} = await accessRefreshTokenGenertion(decoded._id);
    
        if(!accessToken){
            throw new ApiError(501, "Error in Access Token Generation");
        }
        else if(!refreshToken){
            throw new ApiError(501, "Error in Refresh Token Generation");
        }
    
        return res.status(200)
                    .cookie("accessToken", accessToken)
                    .cookie("refreshToken", refreshToken)
                    .json(
                        new ApiResponse(200, "Refresh and Access Token Renewed")
                    );
    } catch (error) {
        console.log(error);
    }
})

export {
    registerUser,
    loginUser,
    logoutUser,
    tokenReGenration
}