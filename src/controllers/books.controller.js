import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Books } from "../models/books.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";


const addBook = asyncHandler(async (req, res) => {
    try {

        const { book_code, bookName, authorName, description } = req?.body;

        if (!book_code) {
            throw new ApiError(400, "Book Code is Required");
        }
        else if (!bookName) {
            throw new ApiError(400, "Book Name is Required");
        }
        else if (!authorName) {
            throw new ApiError(400, "Author Name is Required");
        }

        const book = await Books.create(
            {
                book_code: book_code.toLowerCase(),
                bookName: bookName.toLowerCase(),
                authorName: authorName.toLowerCase(),
                description: description
            }
        )

        if (!book) {
            throw new ApiError(500, "Something went wrong in saving record");
        }

        res.status(201)
            .json(
                new ApiResponse(201, "Record Sucessfully Added")
            );
    } catch (error) {
        console.log(error);
    }
});

const findBook = asyncHandler(async (req, res) => {
    try {
        const { bookName, book_code, authorName } = req?.body;

        if (bookName) {
            const book = await Books.find(
                {
                    bookName: bookName.toLowerCase()
                }
            );
            console.log(book);
            if (!book) {
                throw new ApiError(401, "Book Does not Exist!!!");
            }

            res.status(200)
                .json(new ApiResponse(200, "Books Exist", book));
        }
        else if (book_code) {
            const book = await Books.findOne(
                {
                    book_code: book_code.toLowerCase()
                }
            );
            if (!book) {
                throw new ApiError(401, "Book Does not Exist!!!");
            }

            res.status(200)
                .json(new ApiResponse(200, "Books Exist", book));
        }
        else if (authorName) {
            const book = await Books.findOne(
                {
                    authorName: authorName.toLowerCase()
                }
            );
            if (!book) {
                throw new ApiError(401, "Book Does not Exist!!!");
            }

            res.status(200)
                .json(new ApiResponse(200, "Books Exist", book));
        }
        else {
            throw new ApiError(400, "Data is not given");
        }
    } catch (error) {
        console.log(error);
    }
})

const deleteBook = asyncHandler(async (req, res) => {
    try {
        const { book_code, bookName } = req?.body;
        console.log(bookName);
        if (book_code) {
            const user = await Books.deleteOne(
                {
                    book_code: book_code.toLowerCase()
                }
            );
            console.log(user);
            if (user.acknowledge === false) {
                throw new ApiError(400, "Invalid Book Code");
            }

            res.status(200)
                .json(
                    new ApiResponse(200, "Records Deleted Sucessfully", user)
                );
        }
        else if (bookName) {
            const user = await Books.deleteMany(
                {
                    bookName: bookName.toLowerCase()
                }
            );
            console.log(user);
            if (user.deletedCount === 0) {
                throw new ApiError(400, "Invalid Book Code");
            }

            res.status(200)
                .json(
                    new ApiResponse(200, "Records Deleted Sucessfully", user)
                );
        }
    } catch (error) {
        console.log(error)
    }
});

const updateBook = asyncHandler(async (req, res) => {
    try {
        const { book_code, bookName, authorName, description } = req?.body;
        if(!book_code){
            throw new ApiError(401, "Book Code is Required");
        }
        else if(!bookName){
            throw new ApiError(401, "Book Name is Required");
        }
        else if(!authorName){
            throw new ApiError(401, "Author Name is Required");
        }
        const book = await Books.findOneAndUpdate(
            {
                book_code: book_code
            },
            {
                $set: {
                    bookName: bookName,
                    authorName: authorName,
                    description: description
                }
            },
            {
                new: true
            }
        );
        if (!book) {
            throw new ApiError(400, "Invalid Book Code...")
        }

        res.status(200)
            .json(
                new ApiResponse(200, "Data modified Sucessfully", book)
            );
    } 
    catch (error) {
        console.log(error);
    }
})

export {
    addBook,
    findBook,
    deleteBook,
    updateBook
}