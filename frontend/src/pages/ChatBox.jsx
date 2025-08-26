import { useParams } from "react-router-dom";
import { dummyMessagesData, dummyUserData } from "../assets/assets";
import { useContext, useEffect, useState } from "react";
import moment from "moment";
import { Image, SendHorizontal, X } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import toast from "react-hot-toast";

const ChatBox = () => {
  const { token, backend_url, userData } = useContext(AppContext);
  const { userId } = useParams(); // to_user_id
  const currentUser = dummyUserData; // to_user_id
  const [fromUser, setFromUser] = useState(null);
  const [toUser, setToUser] = useState([]);
  const [text, setText] = useState("");
  const [mediaUrl, setMediaUrl] = useState(null);
  const [messageType, setMessageType] = useState("");
  const [userToChat, setUserToChat] = useState({})
  const [messages, setMessages] = useState([]);


  // Get All Message 
  const getAllMessages = async () => {
    try {
      const response = await axios.post(`${backend_url}/api/message/messages`, {id: userId}, {
        headers: {Authorization: "Bearer " + token}
      })
      if (response.data.success) {
        setMessages(response.data.messages)
      }
    } catch (error) { 
      toast.error(error.response?.data.message || error.message)
    }
  }

  // Handle Submit
  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("text", text);
      formData.append("receiverId", userId);
      formData.append("media", mediaUrl);
      const response = await axios.post(`${backend_url}/api/message/send`, formData, {
        headers: { Authorization: "Bearer " + token }
      });
      if (response.data.success) {
        getAllMessages()
        setText("")
        setMediaUrl(null)
      }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  };
  // Get User I Want to chat
  const getUserIWantToChat = async () => {
    try {
      const response = await axios.post(`${backend_url}/api/message/user-to-chat`, {id: userId});
      if (response.data.success) {
        setUserToChat(response.data.user)
      }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  }

  useEffect(() => {
    getAllMessages()
    getUserIWantToChat()
  }, [])

  return userToChat&& (
    <div className="relative h-screen chat-box overflow-y-auto no-scrollbar">

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-gray-400 py-5">
        <img src={userToChat.profile_picture} alt="user profile picture" className="w-10 rounded-full" />
        <div>
          <p className="text-sm font-semibold">{userToChat.full_name}</p>
          <p className="text-sm font-medium text-gray-400">@{userToChat.username}</p>
        </div>
      </div>

      {/* Display Messages */}
      <div className="min-h-[90vh] flex flex-col gap-5 pt-5 pb-10">
        {
          messages.map((message, index) => (

            message.message_type === "text"
              ?
              (
                <div key={index} className={`w-fit ${message.from_user_id === userData._id ? "me-auto" : "ms-auto"}`}>
                  <p className={`py-2 px-5 bg-white border border-gray-200 shadow-md ${message.from_user_id === userData._id ? "rounded-t-xl rounded-br-xl" : "rounded-t-xl rounded-bl-xl"}`}>{message.text}</p>
                  <p className={`text-sm text-gray-600 ${message.from_user_id === userData._id ? "text-left" : "text-right"}`}>{moment(message.createdAt).format("LT")}</p>
                </div>
              )
              :
              (
                <div key={index} className={`${message.from_user_id === userData._id ? "me-auto" : "ms-auto"}`}>
                  <img src={message.media_url} alt="message picture" className={`w-[250px] h-auto py-2 px-5 bg-white border border-gray-200 shadow-md ${message.from_user_id === userData._id ? "rounded-t-xl rounded-br-xl" : "rounded-t-xl rounded-bl-xl"}`} />
                  <p className={`text-sm text-gray-600 ${message.from_user_id === userData._id ? "text-left" : "text-right"}`}>{moment(message.createdAt).format("LT")}</p>
                </div>
              )


          ))
        }
      </div>

      {/* Send Message */}
      <div className="sticky z-50 w-[100%] h-[55px] px-3 py-2 rounded-full bottom-3 bg-white border-2 border-gray-200 shadow-md">
        {/* Preview Image */}
        {
          mediaUrl &&
          <div className="absolute -translate-y-[108%] rounded-md overflow-hidden right-[10px] w-[200px] border-2 border-gray-400">
            <X className="absolute top-2 right-2 text-red-600 cursor-pointer" onClick={() => { setMediaUrl(null) }} />
            <img src={URL.createObjectURL(mediaUrl)} alt="message picture" />
          </div>
        }
        {/* Form For Send Message */}
        <div className="flex items-center gap-4">
          <input
            value={text} onChange={(event) => { setText(event.target.value); setMediaUrl(null) }}
            type="text" placeholder="Type a message"
            className="block flex-1 outline-none h-[35px] px-4"
          />
          <label htmlFor="image" className="cursor-pointer">
            <Image className="size-8 text-gray-600" />
            <input type="file" id="image" accept="image/*" hidden
              onChange={(event) => { setMediaUrl(event.target.files[0]); setText("") }} />
          </label>
          <button type="submit" onClick={handleSubmit}
            className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer text-white bg-gradient-to-r from-purple-600 to-indigo-600"
          ><SendHorizontal className="size-5" /></button>
        </div>

      </div>

    </div>
  )
};

export default ChatBox;