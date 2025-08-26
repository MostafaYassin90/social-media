import express from "express";
import userAuth from "../middleware/userAuth.js";
import { getMessages, getRecentMessages, getUserIWantToChat, sendMessage } from "../controllers/messageController.js";
import upload from "../config/multer.js";


const messageRouter = express.Router();

messageRouter.post("/send",upload.single("media"), userAuth, sendMessage);
messageRouter.post("/messages", userAuth, getMessages);
messageRouter.post("/user-to-chat", getUserIWantToChat);
messageRouter.get("/recent-messages", userAuth, getRecentMessages)


export default messageRouter;