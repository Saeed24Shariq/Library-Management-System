import {Router} from "express";
import {loginUser, logoutUser, registerUser, tokenReGenration} from "../controllers/user.controller.js"
import { authentication } from "../middleware/auth.middleware.js";
const userRouter = Router();


// Routes here
// |||||
// ^^^^^
// user Routes
userRouter.route('/register').post(registerUser);
userRouter.route('/login').post(loginUser);


// secured Routes
userRouter.route('/logout').post(
    authentication,
    logoutUser
);
userRouter.route("/renewToken").post(tokenReGenration);


export {userRouter}