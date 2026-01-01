import express from "express"
import dotenv from 'dotenv';
dotenv.config()
import { createUser, deleteUserbyId, getAllUser } from "../contollers/userController.js"
import upload from "../config/multer.js"

const userRouter = express.Router()

userRouter.post('/create', upload.array("images", 4), createUser)
userRouter.get('/', getAllUser)
userRouter.delete('/:id', deleteUserbyId)

export default userRouter;
