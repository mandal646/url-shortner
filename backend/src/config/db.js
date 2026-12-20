import mongoose from "mongoose";
import config from "./config.js";

const ConnectDB = async(req,res)=>{
    try {
        await mongoose.connect(config.mongo_uri);
        console.log("Database connected successfully");
        
    } catch (error) {
        console.log("error in database connection");
        
    }
}

export default ConnectDB;