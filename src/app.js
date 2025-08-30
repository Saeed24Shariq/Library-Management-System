import cookieParser from "cookie-parser";
import express, { json, urlencoded } from "express";
import cors from "cors";

const app = express();


app.use(cors(
    {
        origin: process.env.CORS,
        Credentials: true
    }
))
app.use(urlencoded({ limit: "16kb", extended: true }));
app.use(json({ limit: "16kb" }));
app.use(cookieParser());
app.use(express.static("public"));


// importing Router
import {userRouter} from "./routes/user.route.js";
import {bookRouter} from "./routes/books.route.js";
// User Router Prefix
app.use('/api/v1/user', userRouter);
// Books Router Prefix
app.use('/api/v1/book', bookRouter)

export { app };