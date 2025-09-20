
import connectdb from './db_con.js';
import express from 'express';
import dotenv from "dotenv";
import cors from 'cors';
dotenv.config();

import booksRoutes from './routes/booksRoutes.js';


const app=express();
app.use(cors());
app.use(express.json());

app.use('/api/books',booksRoutes);

await connectdb();

app.listen(process.env.port, () => {
  console.log(`server running on port ${process.env.port}`);
});