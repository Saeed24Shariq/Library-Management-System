import mongoose from "mongoose";

const bookSchema = mongoose.Schema(
    {
        book_code: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true
        },
        bookName: {
            type: String, 
            reuiqred: true,
            lowecase: true,
        },
        authorName: {
            type: String,
            required: true,
            lowercase: true
        },
        description: {
            type: String,
        }
    }
)

export const Books = mongoose.model("Books", bookSchema);