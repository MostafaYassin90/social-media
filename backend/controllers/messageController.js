import imageKit from "../config/imageKit.js";
import fs from "fs";
import MessageModel from "../models/messageModel.js";
import UserModel from "../models/userModel.js";

// Send Message
const sendMessage  = async (req, res) => {
  const {userId: senderId} = req;
  const {receiverId, text} = req.body;
  const imageFile = req.file;
  let mediaUrl = ""; 

  // Validation
  if (!text && !imageFile) {
    return res.status(400).json({success:false, message: "Please Type Your Message."})
  }

  // Upload image if exists
  if (imageFile) {
    const imageBuffer = fs.readFileSync(imageFile.path);
    const response = await imageKit.upload({
      file: imageBuffer,
      fileName: imageFile.originalname,
      folder: "/social-media"
    })
    const imageFormat = imageKit.url({
      path: response.filePath,
      transformation: [
        {width: "600"}, {height: "600"}, 
        {format: "webp"}, {quality: "auto"}
      ]
    })
    mediaUrl = imageFormat;
  }

  // Handle Message Type
  const messageType = imageFile ? "image" : "text";


  // Create New Message
  const messageDetails = {
    from_user_id: senderId,
    to_user_id: receiverId,
    text: text,
    media_url: mediaUrl,
    message_type: messageType
  };

  const newMessage= new MessageModel(messageDetails);

  const message = await newMessage.save();

  return res.status(201).json({success:true})

}

/* ----------------------------------------- */
// Get Messages
const getMessages = async (req,res) => {
  const {userId} = req;
  const {id} = req.body;

  const messages = await MessageModel.find({$or:
    [
      {from_user_id: userId, to_user_id: id},
      {from_user_id: id, to_user_id: userId}
    ]
  }).sort({createdAt: -1});
  
  // Mark Message as seen
  await MessageModel.updateMany(
    {from_user_id: id, to_user_id: userId},
    {seen: true}
  )

  return res.status(200).json({success:true, messages: messages})
}

/* ----------------------------------------- */
// Get Messages
const getUserIWantToChat = async (req,res) => {
  try {
    
  const {id} = req.body;
  const user = await UserModel.findById(id);
  return res.status(200).json({success: true, user: user})
  } catch (error) {
    return res.status(500).json({success:false, message: `Internal Server Error ${error.message}`})
  }
}

/* ----------------------------------------- */
// Get Recent Messages
const getRecentMessages = async (req,res) => {
  const {userId} = req;

  const recentMessage = await MessageModel.find({
    to_user_id: userId
  }).populate("from_user_id to_user_id").sort({createdAt: -1})

  return res.status(200).json({success:true, recentMessages: recentMessage})

}


export {
  sendMessage,
  getMessages,
  getRecentMessages,
  getUserIWantToChat
}