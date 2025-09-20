import mongoose from 'mongoose';
import dotenv from "dotenv";
dotenv.config();
const connectdb=async()=>{
    const URL=`${process.env.db_url}`;
    try{
    await mongoose.connect(URL)
    console.log("mongodb is connected");
    }catch(error){
        console.log(error.message);
    }
}
export default connectdb;