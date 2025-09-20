import mongoose from "mongoose";

const booksSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    genre:{
    type: String,
    required: true,
    enum: ["Fiction", "Non-Fiction", "Sci-Fi", "Fantasy", "Biography", "Others","Comics","Story","Personal development"]
  },
  publishedYear:{
    type: Number,
    required: true
  },
  status:{
    type: String,
    enum: ["Available", "Issued"],
    default: "Available"
  },
  isDeleted:{
   type:Boolean,
   default:false
  }
},{
    timestamps:true
})
const Books = mongoose.model("Book", booksSchema);
export default Books;