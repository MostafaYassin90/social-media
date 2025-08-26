import UserModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import fs from "fs";
import imageKit from "../config/imageKit.js";
import ConnectionModel from "../models/connectionModel.js";
import PostModel from "../models/postModel.js";
import "dotenv/config";


// User Login
const userLogin = async (req, res) => {
  const { id, email, full_name, username, profile_picture } = req.body;
  const findUser = await UserModel.findOne({ email: email });
  console.log(req.body)
  if (findUser) {
    const userJwtPayload = {
      id: findUser._id
    }
    const token = jwt.sign(userJwtPayload, process.env.JWT_SECRET_KEY)
    return res.status(201).json({ success: true, user: { ...findUser._doc, token: token, message: `Welcome, ${findUser.full_name}` } })
  } else {
    const userDetails = {
      _id: id,
      email: email,
      full_name: full_name,
      username: username,
      profile_picture: profile_picture
    }

    // Create User
    const newUser = new UserModel(userDetails);
    const user = await newUser.save()

    // Jenerate Token
    const userJwtPayload = {
      id: user._id
    }
    const token = jwt.sign(userJwtPayload, process.env.JWT_SECRET_KEY);

    return res.status(201).json({ success: true, user: { ...user._doc, token: token}, message: `Welcome, ${user.full_name}` })
  }
}

// User update
const userUpdate = async (req,res) => {
  const {userId} = req;
  const files = req.files; 
  const {full_name, username, bio,location} = req.body;
  let profilePictureUpdated;
  let profileCoverUpdated;


  if (!full_name && !username && !profile_picture && !cover_photo && !bio && !location) {
    return res.status(400).json({success:false, message: "The Requireds Data Are Missing"})
  };

  // Find User
  const user = await UserModel.findById(userId);
  if (!user) {
    return res.status(404).json({success:false, message: "User Not Found"})
  }

  // Upload Profile picture and cover if exists
  if (files.profile_picture) {
    const file = files.profile_picture[0]
    const imageBuffer = fs.readFileSync(file.path)
    const response = await imageKit.upload({
      file: imageBuffer,
      fileName: file.originalname,
      files: "/social-media"
    })
    const imgFormat = imageKit.url({
      path: response.filePath,
      transformation: [
        {width: "400"}, {height: "400"}, 
        {format: "webp"}, {quality:"auto"}
      ]
    })
    profilePictureUpdated = imgFormat
  }
  if (files.cover_photo) {
    const file = files.cover_photo[0]
    const imageBuffer = fs.readFileSync(file.path)
    const response = await imageKit.upload({
      file: imageBuffer,
      fileName: file.originalname,
      files: "/social-media"
    })
    const imgFormat = imageKit.url({
      path: response.filePath,
      transformation: [
        {width: "1280"}, {height: "800"}, 
        {format: "webp"}, {quality:"auto"}
      ]
    })
    profileCoverUpdated = imgFormat
  }

  // Update User
  const userUpdated = await UserModel.findByIdAndUpdate(userId, {
    $set: {
      profile_picture: profilePictureUpdated && profilePictureUpdated,
      cover_photo: profileCoverUpdated && profileCoverUpdated,
      full_name: full_name,
      username: username && username + Math.floor(Math.random() * 100),
      bio: bio,
      location: location
    }
  }, {new: true})

  return res.status(201).json({success:true, userUpdated: userUpdated, message : "Profile Has Been Updated"})

}

// Find User profile
const findUserProfile = async (req,res) => {
  try {
    //  const {userId} = req;
     const {profileId} = req.body;

  // Find User
  const user = await UserModel.findById(profileId);
  if (!user) {
    return res.status(404).json({success:false, message: "User Not Found."})
  }
  // Find All Posts for this user
  const posts = await PostModel.find({user: profileId}).populate("user");

  return res.status(200).json({success:true, user: user, posts: posts})
  }catch(error) {
    return res.status(500).json({success:false, message: `Internal Server Error ${error.message}`})
  }
}

// Find User data
const getUserData = async (req,res) => {
  const {userId} = req;
  const user = await UserModel.findById(userId);
  if (!user) {
    return res.status(404).json({success:false, message: "User Not Found"})
  }
  return res.status(200).json({success:true, user: user})
}

// Get All Users
const getAllUsers = async (req,res) => {
  const {userId} = req;
  const users = await UserModel.find();
  const usersFiltering = users.filter((user) => user._id !== userId);
  return res.status(200).json({success:true, users: usersFiltering})
}

// Discover User
const discoverUsers = async (req,res) => {
  const {userId} = req;
  const { input } = req.body;

  const allUsers = await UserModel.find({
    $or: [
      {full_name: new RegExp(input, "i")},
      {username: new RegExp(input, "i")},
      {email: new RegExp(input, "i")},
      {location: new RegExp(input, "i")}
    ]
  })

  const finallyUsers = allUsers.filter((user) => user._id !== allUsers);

  return res.status(200).json({success:true, users: finallyUsers})
}

// Follow User
const followUser = async (req,res) => {
  const {userId} = req;
  const {followedUserId} = req.body;

  // Find Current User
  const currentUser = await UserModel.findById(userId)
  if (!currentUser) {
    return res.status(404).json({success:false, message: "User Not Found 1"})
  };
  // Add userFollowed ID To Current User Following Array
  await UserModel.findByIdAndUpdate(userId, {
    $addToSet : {
      following: followedUserId
    }
  }, {new: true});


  // Find Followed User
  const followedUser = await UserModel.findById(followedUserId);
  if (!followedUser) {
    return res.status(404).json({success:false, message: "User Not Found 2"})
  };

  await UserModel.findByIdAndUpdate(followedUserId, {
    $addToSet: {
      followers: userId
    }
  }, {new: true});


  return res.status(200).json({success:true, message: "Followed Has Been Sent"})


  

  /* 
  current User
  following: [userFollowed]
  followers: []
  */
  /* 
  followed User
  following: []
  followers: [userId]
  */
}

// UnFollow
const unFollowUser = async (req,res) => {
  const {userId} = req;
  const {followedUserId} = req.body;

  let currentUser = await UserModel.findById(userId);
  if (!currentUser) {
    return res.status(404).json({success:false, message: "User Not Found."})
  }
  // remove followedUserId from following data
  currentUser.following = currentUser.following.filter((item) => item !== followedUserId);
  await currentUser.save()

  // Remove CurrentUserId from followed user [followers propery]
  let followedUser = await UserModel.findById(followedUserId)
  if (!followedUser) {
    return res.status(404).json({success:false, message: "User Not Found."})
  }
  followedUser.followers = followedUser.followers.filter((item) => item !== userId);
  await followedUser.save();


  // Check Connections
  const connections = await ConnectionModel.findOne({
    $or: [
      { from_user_id: userId, to_user_id: followedUserId },
      { from_user_id: userId, to_user_id: followedUserId },
    ]
  })
  if (connections.from_user_id === userId && connections.to_user_id === followedUserId || connections.from_user_id === followedUserId && connections.to_user_id === userId) {
    await ConnectionModel.findByIdAndDelete(connections._id)
  }

  return res.status(200).json({success:true, message: "You Are No Longer Following this user."})
}

// Send Connection Request
const sendConnectionRequest = async (req, res) => {
  const {userId} = req;
  const {id} = req.body;

  // CHeck if connection is already exists
  const connection = await ConnectionModel.findOne({
    $or: [
      {from_user_id: userId, to_user_id: id},
      {from_user_id: id, to_user_id: userId},
    ]
  })
  if (!connection) {
    await ConnectionModel.create({
      from_user_id: userId,
      to_user_id: id
    })
    return res.status(200).json({success:true, message: "Connection Request sent successfully"})
  }else if (connection && connection.status === "accepted"){
    return res.status(400).json({success:false, message: "You are already connection with this user"})
  }
  return res.status(400).json({success:false, message: "Connection Request Pending"})
}

// Get User Connections
const getUserConnections = async (req,res) => {
  const {userId} = req;
  const user = await UserModel.findById(userId).populate("connections followers following");
    console.log(user)
  const followers = user.followers;
  const following = user.following;
  const connections = user.connections;
  const pending = 
  (await ConnectionModel.find({to_user_id: userId, status: "pending"}).populate("from_user_id")).map(connection=>connection.from_user_id);

  return res.status(200).json({success:true, followers, following, connections, pending})

}


// Accept Connection Request 
const acceptConnectionRequest = async (req, res) => {
  const {userId} = req;
  const {id} = req.body;

  const connection  = await ConnectionModel.findOne({from_user_id: id, to_user_id: userId, status: "pending"})
  connection.status = "accepted";
  await connection.save()

  // Find User And add id to userid
  const user= await UserModel.findById(userId);
  user.connections.push(id);
  await user.save()

  const toUser = await UserModel.findById(id);
  toUser.connections.push(userId);
  await toUser.save();

  return res.status(200).json({success:true, message: "Connection Accepted Successfully!"})


}



export {
  userLogin,
  userUpdate,
  findUserProfile,
  discoverUsers,
  followUser,
  unFollowUser,
  sendConnectionRequest,
  acceptConnectionRequest,
  getUserConnections,
  getUserData,
  getAllUsers
}