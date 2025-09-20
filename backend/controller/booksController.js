import Books from "../model/books.js";

//api for add the books in the database
export const addBooks=async(req,res)=>{
    try{
        const {title, author, genre, publishedYear, status}=req.body;

        if(!title||!author||!genre||!publishedYear){
            return res.status(400).json({message:"These fields are required"})
        }
        const booksSchema={
            title:title,
            author:author,
            genre:genre,
            publishedYear:publishedYear,
            status: status || "Available"
        }
        const add_books=await Books.create(booksSchema);
        if(add_books){
            return res.status(200).json({message:"Books added"})
        }
        else{
            return res.status(500).json({message:"Internal server error failed to add the book"});
        }
    }catch(error){
        console.log("the error is",error);
        return res.status(500).json({message:"Internal server error failed to add the book"});
    }
}

//fetch the details of the book by id
export const fetchBookDetails=async(req,res)=>{
    try{
          const {id}=req.query;
          console.log(id);
          const book_details=await Books.findById(id);
          if(book_details){
            return res.status(200).json(book_details);
          }
          return res.status(404).json({message:"Failed to fetch the books details"});
    }catch(error){
        console.log("the error is",error);
        return res.status(500).json({message:"Filed to fetch the book details"})
    }
}

//api for fetch the books from the database
export const fetchAllBooks=async(req,res)=>{
    try{
    const page=parseInt(req.query.page)||1;
    console.log(page);
    const limit=10;
    const skip=(page-1)*limit;

    const totalBooks = await Books.countDocuments();

    const Books_data=await Books.find({isDeleted:false}).skip(skip).limit(limit).sort({createdAt:-1});
    if(Books_data){
        return res.status(200).json({data:Books_data,totalBooks:totalBooks,page:page,totalPages:Math.ceil(totalBooks/limit)})
    }
    return res.status(404).json({message:"Failed to fetch the books details"})
}catch(error){
    console.log(error);
    return res.status(500).json({message:"Internal server error failed to fetch the books"})
}
}

//api for delete the book details by id
export const deletebook=async(req,res)=>{
    try{
        const {bookId}=req.params;
        const delete_book=await Books.findByIdAndUpdate({_id:bookId},{$set:{isDeleted:true},new:true});
        if(delete_book){
          return res.status(200).json({message:"Book deleted successfully"})
        }
        return res.status(500).json({message:"Internal server error failed to delete the book"})
    }catch(error){
        console.log("the error is",error);
        return res.status(500).json({message:"Internal server error failed to delete the book"})
    }
}

//api for update the book by id
export const editBook=async(req,res)=>{
    try{
    const { id } = req.params;
    const { title, author, genre, publishedYear, status } = req.body;
    console.log("the genre coming is",genre);
    const updatedBook = await Books.findByIdAndUpdate(id,{ title, author, genre, publishedYear, status },{ new: true, runValidators: true })
    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ message: "Book updated successfully", book: updatedBook });
    }catch(error){
        console.log("the error is",error);
        return res.status(500).json({message:"Internal server error"});
    }
}

//api for filter and search


export const searchbook = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const { search, genre, status } = req.query;
    console.log("the apis is called and the search query is",search);

    
    let query = { isDeleted: { $ne: true } }; 

   
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },  
        { author: { $regex: search, $options: "i" } }
      ];
    }

    
    if (genre) {
      query.genre = genre;
    }

   
    if (status) {
      query.status = status;
    }

    const totalBooks = await Books.countDocuments(query);

    const books = await Books.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      data: books,
      totalBooks,
      page,
      totalPages: Math.ceil(totalBooks / limit),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
