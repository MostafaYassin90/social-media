import imageKit from "../config/imageKit.js";
import fs from "fs";
import PostModel from "../models/postModel.js";
import UserModel from "../models/userModel.js";


/* ------------------------------------------------------ */

/* Create a post  */
const createPost = async (req, res) => {

  try {
    const { userId } = req;
    const { content } = req.body;
    const files = req.files;
    let imagesUrl = [];
    let postType = "";

    // Validation
    if (!content && !files) {
      return res.status(400).json({ success: false, message: "The Requireds Data are missing." })
    }

    // Upload Image and store it in the imageURL var
    if (files && files.length > 0) {
      const response = await Promise.all(files.map(async (file) => {

        // Upload Image
        const uploaded = await imageKit.upload({
          file: fs.readFileSync(file.path),
          fileName: file.originalname,
          folder: "social-media"
        })

        // formatting image
        const imageFormat = imageKit.url({
          path: uploaded.filePath,
          transformation: [
            { width: "1280" },
            { height: "800" },
            { format: "webp" },
            { quality: "auto" }
          ]
        })

        imagesUrl.push(imageFormat);
      }))
    }

    // POst Type
    if (content && files.length > 0) {
      postType = "text_with_image"
    } else if (content && files.length == 0) {
      postType = "text"
    } else if (!content && files.length > 0) {
      postType = "image"
    }

    // POst Details
    const postDetails = {
      user: userId,
      content: content,
      image_urls: imagesUrl,
      post_type: postType
    } 

    const newPost = new PostModel(postDetails);
    const post = await newPost.save();

    return res.status(201).json({ success: true, post: post, message: "Post Has Been Added Successfully." })
  } catch (error) {
    return res.status(500).json({ success: false, message: `Internal Server Error ${error.message}` })
  }

};

/* ------------------------------------------------------ */
// Get Posts
const getPosts = async (req, res) => {
  const {userId} = req;
  const user = await UserModel.findById(userId)
  const userIds = [userId, ...user.following, ...user.followers];
  try {
    const posts = await PostModel.find({}).populate("user").sort({createdAt: -1});
    return res.status(200).json({ success: true, posts: posts })
  } catch (error) {
    return res.status(500).json({success:false, message: `Internal Server Error ${error.message}`})
  }
}

/* ------------------------------------------------------ */
// Get Posts for user
const getPostsForUser = async (req,res) => {
  const {userId} = req;
  const user = await UserModel.findById(userId);
  if (!user) {
    return res.status(404).json({success:false, message: "User Not Found"});
  }
  // Get Posts
  const posts = await PostModel.find({user: userId});

  return res.status(200).json({success:true, posts: posts});
}

/* ------------------------------------------------------ */
// Like Any post
const likePost = async (req, res) => {
  try {
    const {userId} = req;
  const {postId} = req.body;

  // Find Post by post iD
  const post = await PostModel.findById(postId);

  // Check if user already like this post before then we will do unlike
  if (post.likes_count.includes(userId)) {
   post.likes_count = post.likes_count.filter((item) => item !== userId);
    await post.save()
    return res.status(200).json({success:true, message: "Post Unliked"})
  }

  // Like Post by add userid to likes_count
  post.likes_count.push(userId);
  await post.save();
  return res.status(200).json({success:true, message: "Post Liked"})
  } catch (error) {
    return res.status(500).json({success:false, message: `Internal Server Error ${error.message}`})
  }

}


export {
  createPost,
  getPosts,
  getPostsForUser,
  likePost
}