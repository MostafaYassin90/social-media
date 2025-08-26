import express from "express";
import userAuth from "../middleware/userAuth.js";
import { createStory, getAllStories } from "../controllers/storyController.js";
import upload from "../config/multer.js";


const storyRouter = express.Router();

storyRouter.post("/add", userAuth, upload.single("media"), createStory);
storyRouter.get("/stories", userAuth, getAllStories)

export default storyRouter;