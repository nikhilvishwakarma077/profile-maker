import express from "express";
import dotenv from 'dotenv';
dotenv.config()
import cors from "cors";
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoutes.js";

const app = express();

app.use(cors({
    origin: "*"
}));
app.use(express.json());
 
connectDB()

const PORT = process.env.PORT || 4000;


app.use("/api/user", userRouter)


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
});