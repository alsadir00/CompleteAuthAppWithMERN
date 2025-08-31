import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDB from './config/mongoDB.js'
import authRouter from "./routes/authRoute.js";
import userRouter from "./routes/userRoutes.js";



dotenv.config();




const app = express();
const port = process.env.PORT || 4000;
connectDB();



app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cookieParser())

connectDB();

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(port, () =>{
    console.log(`server running ${port}`);
    
})