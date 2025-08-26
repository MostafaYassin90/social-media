import mongoose from "mongoose";

// User Schema
const userSchema = new mongoose.Schema({
  _id: {type:String, required: true},
  email: {type:String, required: true, unique: true},
  full_name : {type:String, required: true},
  username: {type:String, required: true},
  bio: {type:String, default: "Hey There! I am Using Infinite Chat."},
  profile_picture: {type:String, default: ""},
  cover_photo: {type:String, default: ""},
  location: {type:String, default: ""},
  followers: [{type:String, ref:"User"}],
  following: [{type:String, ref:"User"}],
  connections: [{type:String, ref:"User"}],

})


// User Model
const UserModel = mongoose.model("User", userSchema);

export default UserModel;