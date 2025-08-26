import mongoose from "mongoose";

// Post Schema
const postSchema = new mongoose.Schema({
  user: {type:String, ref: "User", required: true},
  content: {type:String, default: ""},
  image_urls: [{type:String}],
  post_type: { type:String, enum:["text", "image", "text_with_image"] , required: true },
  likes_count: [{type:String, ref:"User"}],
}, {timestamps: true, minimize: false})

// Post Model
const PostModel = mongoose.model("Post", postSchema)

export default PostModel;