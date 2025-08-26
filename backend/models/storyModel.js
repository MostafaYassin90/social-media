import mongoose from "mongoose";

// Story Schema 
const storySchema = new mongoose.Schema({
  user: {type:String, ref: "User", required: true},
  content: {type:String, default: ""},
  media_url: {type:String, default: ""},
  media_type: {type:String, enum:["text", "image", "video"], required: true},
  background_color: {type:String, required: true},
  views_count: [{type:String, ref: "User"}],
  createdAt: {type:Date, default: Date.now(), expires: 60 * 60 * 24 }
}, {updatedAt: true, createdAt: false, minimize:false});


// Story model
const StoryModel = mongoose.model("Story", storySchema);

export default StoryModel;