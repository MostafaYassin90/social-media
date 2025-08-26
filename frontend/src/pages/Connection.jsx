import { useState } from "react"
import { dummyConnectionsData, dummyFollowersData, dummyFollowingData, dummyPendingConnectionsData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { UserCheck, UserPlus, UserRoundPen, Users } from "lucide-react";
import axios from "axios";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Connection = () => {
  const { userData, token, backend_url } = useContext(AppContext);
  const [userConnectionsData, setUserConnectionsData] = useState([]);
  const [mode, setMode] = useState("Followers");
  const navigate = useNavigate();

  // Get User Connactions
  const getUserConnections = async () => {
    const response = await axios.get(`${backend_url}/api/user/connections`, {
      headers: { Authorization: "Bearer " + token }
    })
    if (response.data.success) {
      const followers = response.data.followers;
      const following = response.data.following;
      const connections = response.data.connections;
      const pending = response.data.pending;
      setUserConnectionsData([
        { title: "Followers", value: followers, count: followers.length, icon: Users },
        { title: "Following", value: following, count: following.length, icon: UserCheck },
        { title: "Pending", value: pending, count: pending.length, icon: UserRoundPen },
        { title: "Connections", value: connections, count: connections.length, icon: UserPlus }
      ])
    }
  }

  // UnfollowHandler
  const unfollowHandler = async (id) => {
    const response = await axios.post(`${backend_url}/api/user/un-follow`, { followedUserId: id }, {
      headers: { Authorization: "Bearer " + token }
    })
    if (response.data.success) {
      toast.success(response.data.message);
      getUserConnections()
    }
  }

  // Accept Connaction
  const acceptConnection = async (id) => {
    try {
        const response = await axios.post(`${backend_url}/api/user/accept`, {id:id }, {
          headers: {Authorization: "Bearer " + token}
        })
        if (response.data.success) {
          toast.success(response.data.message)
          getUserConnections()
        }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  }

  

  useState(() => {
    getUserConnections()
  }, [])

  return (
    <div className="h-screen overflow-y-scroll no-scrollbar py-10 pl-10 pr-5">

      {/* Title */}
      <div className="mb-5">
        <h3 className="text-xl font-semibold mb-2">Connection</h3>
        <p className="text-gray-600">Manage your network and discover new connections</p>
      </div>

      {/* Display User Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {
          userConnectionsData.map((item, index) => (
            <div key={index} className="bg-white border border-gray-200 shadow-md flex flex-col gap-1 items-center justify-center p-5 rounded-md text-xl">
              <p className="font-semibold">{item.count}</p>
              <p className="text-gray-700">{item.title}</p>
            </div>
          ))
        }
      </div>

      {/* User Tabs */}
      <div className="flex items-center gap-4 w-fit bg-white border-gray-200 shadow-md rounded-md my-10">
        {
          userConnectionsData.map((tab, index) => (
            <button key={index} onClick={() => { setMode(tab.title) }}
              className={`flex items-center gap-1 py-3 px-5 cursor-pointer ${mode === tab.title ? "font-semibold text-[#0075ff]" : "text-gray-600"}`}>
              <span><tab.icon /></span>
              <span>{tab.title}</span>
            </button>
          ))
        }
      </div>

      {/* Display Users Details Based on mode */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {
          userConnectionsData.map((item) => {
            if (item.title === mode) {
              return (
                item.value.map((user, index) => (
                  <div key={index} className="flex items-start gap-4 bg-white border-gray-200 rounded-md shadow-md p-5">
                    <img src={user.profile_picture} alt="user profile picture" className="w-10 h-10 rounded-full" />
                    <div className="w-[90%]">
                      <p className="font-bold">{user.full_name}</p>
                      <p className="text-sm text-gray-600">@{user.username}</p>
                      <p className="w-[90%] truncate overflow-hidden text-nowrap">{user.bio}</p>
                      <div className="w-[90%] flex items-center gap-3">
                        <button onClick={() => { navigate(`/profile/${user._id}`) }}
                          className="flex-1 mt-4 py-2 px-2 rounded-md text-white bg-[#0075ff] cursor-pointer">View Profile</button>
                        {

                          item.title === "Following" ?
                            <button onClick={() => { unfollowHandler(user._id) }} className="flex-1 mt-4 py-2 px-5 rounded-md text-black bg-gray-200 cursor-pointer">UnFollow</button> :
                            item.title === "Pending" ?
                              <button onClick={() => {acceptConnection(user._id)}} className="flex-1 mt-4 py-2 px-5 rounded-md text-black bg-gray-200 cursor-pointer">Accept</button> :
                              item.title === "Connections" ?
                                <button onClick={() => { navigate(`/messages/${user._id}`) }}
                                  className="flex-1 mt-4 py-2 px-5 rounded-md text-black bg-gray-200 cursor-pointer">Message</button>
                                : null
                        }
                      </div>
                    </div>
                  </div>
                ))
              )
            }

          })
        }
      </div>

    </div>
  )
}

export default Connection;
