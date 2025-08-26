import express from "express";
import upload from "../config/multer.js";
import userAuth from "../middleware/userAuth.js";
import { createPost, getPosts, getPostsForUser, likePost } from "../controllers/postController.js";

const postRouter = express.Router();

postRouter.post("/create", upload.array("images", 4) , userAuth, createPost);
postRouter.get("/all-posts", userAuth, getPosts);
postRouter.get("/user-posts", userAuth, getPostsForUser);
postRouter.post("/like", userAuth, likePost);


export default postRouter;
