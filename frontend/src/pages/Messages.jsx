import { useContext, useEffect, useState } from "react";
import { dummyConnectionsData } from "../assets/assets";
import { Eye, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Messages = () => {
  const {userData, backend_url, token} = useContext(AppContext);
  const [usersConnection, setUserConnection] = useState([]);
  const navigate = useNavigate();

  // Get User Connection
  const getUsersConnection = async () => {
   try {
    const response = await axios.get(`${backend_url}/api/user/connections`, {
      headers: {Authorization: "Bearer " + token}
    })
    if (response.data.success) {
      setUserConnection(response.data.connections)
    }
   } catch (error) {
    toast.error(error.response?.data.message || error.message)
   }
  }
  useEffect(() => {
    getUsersConnection()
  }, [])

 
  return (
    <div className="py-10 pl-10 pr-5">

      <div className="mb-8">
        <h2 className="text-[20px] font-semibold">Messages</h2>
        <p className="text-gray-600">Talk to your freinds and family</p>
      </div>

      <div className="flex flex-col gap-10">

        {
          usersConnection.map((user, index) => (
            <div className="bg-white p-5 shadow-xl rounded-md flex justify-between items-center gap-2" key={index}>
              <div className="flex items-start gap-2">
                <img src={user.profile_picture} alt="user-profile-picture" className="w-10 rounded-full" />
                <div>
                  <p className="text-sm font-semibold">{user.full_name}</p>
                  <p className="text-sm text-gray-600">@{user.username}</p>
                  <p className="text-sm text-gray-600">{user.bio}</p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <button onClick={() => {navigate(`/messages/${user._id}`)}}
                  className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center cursor-pointer"
                > <MessageSquare className="w-5" /> </button>
                <button onClick={() => {navigate(`/profile/${user._id}`)}}
                  className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center cursor-pointer"
                > <Eye className="w-5" /> </button>
              </div>
            </div>
          ))
        }

      </div>

    </div>
  )
}

export default Messages