import { MapPin, MessageCircle, Plus, UserPlus } from "lucide-react";
import { useContext, useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import axios from "axios";

export const UserCard = ({ user, getAllUsers }) => {
  const {userData, token, backend_url, getUserData} = useContext(AppContext);

  // Handle Follow
  const handleFollow = async (id) => {
    try {
      const response = await axios.post(`${backend_url}/api/user/follow`, {followedUserId: id}, {
        headers: {Authorization: "Bearer " + token}
      })
      if (response.data.success) {
        handleConnections(id)
        getAllUsers()
        toast.success(response.data.message)
      }
    } catch (error) {
      toast.error(error.response?.data.messsage ||error.message)
    }
  };

  // Handle Connections 
  const handleConnections = async (id) => {
    try {
      const response = await axios.post(`${backend_url}/api/user/connect`, {id: id}, {
        headers: {Authorization: "Bearer " + token}
      })
      if (response.data.success) {
        getAllUsers()
        toast.success(response.data.message)
      }
    } catch (error) {
      toast.error(error.response?.data.messsage ||error.message)
    }
  };

  useEffect(() => {
    getUserData()
  }, [user])

  return (
    <div className="bg-white text-center p-5 rounded-md border border-gray-200 flex flex-col gap-1">
      <img src={user.profile_picture} alt="user profile picture" className="w-14 h-14 rounded-full mx-auto" />
      <p className="font-bold">{user.full_name}</p>
      <p className="text-sm text-gray-600 font-medium">@{user.username}</p>
      <p className="text-[15px] text-gray-700 font-medium">{user.bio}</p>
      <div className="flex items-center gap-4 justify-center">
        <div className="flex-1 flex items-center justify-center gap-1 p-[2px] px-2 rounded-full h-[30px] border border-gray-400 text-xs font-medium text-gray-600"> <MapPin className="w-4" /> {user.location} </div>
        <div className="flex-1 text-xs font-medium border border-gray-400 rounded-full flex justify-center gap-1 items-center py-[2px] h-[30px] px-2 text-gray-600"> {user.followers.length} Followers</div>
      </div>
      {/* Buttons Action */}
      <div className="flex items-center gap-4 mt-4">
        <button onClick={() => {handleFollow(user._id)}} disabled={userData.following.includes(user._id)}
        className="flex-1 flex items-center gap-1 bg-[#0075ff] text-white py-2 px-2 rounded-md justify-center cursor-pointer">
          <span> <UserPlus className="w-4"/> </span> 
          {userData.following.includes(user._id) ? "Following" : "Follow"}
        </button>
        <button onClick={() => {handleConnections()}}>
          {
            userData.connections.includes(user._id)
              ? <span className="w-14 h-10 flex items-center justify-center rounded-md cursor-pointer border-2 border-gray-200"><MessageCircle className="w-5"/></span>
              : <span className="w-14 h-10 flex items-center justify-center rounded-md cursor-pointer border-2 border-gray-200"><Plus className="w-5"/></span>
          }
        </button>
      </div>
    </div>
  )
}
