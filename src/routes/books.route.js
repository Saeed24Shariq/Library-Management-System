import { Router } from "express";
import { addBook, deleteBook, findBook, updateBook } from "../controllers/books.controller.js";
import { authentication } from "../middleware/auth.middleware.js";

const bookRouter = Router();


// Secure Routes
bookRouter.route("/add").post(
    authentication,
    addBook
);

bookRouter.route("/find").get(
    authentication,
    findBook,
)

bookRouter.route("/delete").delete(
    authentication,
    deleteBook
)

bookRouter.route("/update").put(
    authentication,
    updateBook
)

export {bookRouter}