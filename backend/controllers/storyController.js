import fs from "fs";
import imageKit from "../config/imageKit.js";
import StoryModel from "../models/storyModel.js";
import UserModel from "../models/userModel.js";


/* ------------------------------------------------------- */

// Create Story
const createStory = async (req, res) => {
  const { userId } = req;
  const { content, media_type, background_color } = req.body;
  const mediaFile = req.file;
  let mediaUrl = "";

  // Validation
  if (!content && !mediaFile) {
    return res.status(400).json({success:false, message: "The Requireds data are missing"})
  }
  
  // Upload Media
  if (mediaFile) {
    const mediaBuffer = fs.readFileSync(mediaFile.path);
    const response = await imageKit.upload({
      file: mediaBuffer,
      fileName: mediaFile.originalname,
      folder: "/social-media"
    });
    if (mediaFile.mimetype.startsWith("image")) {
      const imageFormat = imageKit.url({
        path: response.filePath,
        transformation: [
          { width: "1280" }, { height: "800" }, { format: "webp" }, { quality: "auto" }
        ]
      })
      mediaUrl = imageFormat
    } else {
      const imageFormat = imageKit.url({
        path: response.filePath,
        transformation: [
          { width: "1280" }, { height: "800" }, { quality: "auto" }
        ]
      })
      mediaUrl = imageFormat
    }
  }

  // Story Details
  const storyDetails = {
    user: userId,
    content: content,
    media_url: mediaUrl,
    media_type: media_type,
    background_color: background_color
  }

  // Create New Story
  const newStory = new StoryModel(storyDetails);
  const story = await newStory.save();

  return res.status(201).json({success:true, story: story, message: "Story has been added successfully"})


}


/* ------------------------------------------------------- */
// Get all stories
const getAllStories = async (req,res) => {

  try {
  const {userId} = req;
  // const user = await UserModel.find(userId);

  // Get stories 
  // const stories = await StoryModel.find({user: {$in: userIds}}).populate("user").sort({createdAt: -1})
  const stories = await StoryModel.find({}).populate("user").sort({createdAt: -1})

  return res.status(200).json({success:true, stories: stories})
  }catch(error) {
    return res.status(500).json({success:false, message: `Internal Server Error ${error.message}`})
  }
  
} 



export {
  createStory,
  getAllStories
}

/* 

  const userIds = [userId, ...user.followers, ... user.following];
*/