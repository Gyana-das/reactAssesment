import express from 'express';
import { addBooks,fetchBookDetails,fetchAllBooks,deletebook,editBook,searchbook} from '../controller/booksController.js';
const router=express.Router();
router.post("/addbooks",addBooks);
router.get("/fetchBookDetails",fetchBookDetails);
router.get("/getallbooks",fetchAllBooks);
router.put("/updatebook/:id",editBook);
router.delete("/deletebook/:bookId",deletebook);
router.get("/searchbook",searchbook);

 export default  router;