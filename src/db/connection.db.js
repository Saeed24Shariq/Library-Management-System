import mongoose from "mongoose";
import { DBNAME } from "../constants.js";

const makeConection = async () =>{
    try{
        const DBInstance = await mongoose.connect(`${process.env.DATABASE_URL}/${DBNAME}`);
        console.log(`DB Connected || Host: ${process.env.DATABASE_URL}/${DBNAME}`);
    }
    catch(error){
        console.log(error);
    }
}

export default makeConection;