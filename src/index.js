import { app } from "./app.js";
import dbConnection from "./db/connection.db.js"
import dotenv from "dotenv";

dotenv.config(
    {
        path: "./.env"
    }
)

dbConnection()
    .then(() => {
        const port = process.env.PORT;
        app.on("error", (error) => {
            console.log(error);
        })
        app.listen(port, () => {
            console.log(`server is listening on http://localhost:${port}`);
        })
    })
    .catch((error) => {
        console.log(error);
    })