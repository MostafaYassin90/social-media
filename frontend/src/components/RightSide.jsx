import { useContext, useEffect, useState } from "react"
import { assets, dummyRecentMessagesData } from "../assets/assets"
import moment from "moment";
import { Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const RightSide = () => {
  const { userData, token, backend_url } = useContext(AppContext);
  const [recentMessage, setRecentMessage] = useState([]);

  const getRecentMessage = async () => {
    try {
      const response = await axios.get(`${backend_url}/api/message/recent-messages`, {
        headers: { Authorization: "Bearer " + token }
      })
      if (response.data.success) {
        setRecentMessage(response.data.recentMessages);
      }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  };
  useEffect(() => {
    getRecentMessage()
  }, []);

  return (
    <div className="max-xl:hidden min-w-[400px] max-w-[400px] py-10 pr-5 flex flex-col gap-10">

      {/* Sponsored */}
      <div className="bg-white p-5 shadow-2xl rounded-xl">
        <h3>Sponsored</h3>
        <img src={assets.sponsored_img} alt="sponsored picture" className="w-full  rounded-md mt-5" />
        <p className="text-sm text-gray-800 font-medium my-3">Email marketing</p>
        <p className="text-sm text-gray-600">Supercharge your marketing with a powerful, easy-to-use platform built for results.</p>
      </div>

      {/* Recent Message */}
      <div className="bg-white p-5 shadow-2xl rounded-xl">
        <h2>Recent Message</h2>
        <div className="flex flex-col gap-5 mt-5">
          {
            recentMessage.map((message, index) => (
              <Link to={`/messages/${message.from_user_id._id}`} key={index} className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img src={message.from_user_id.profile_picture} alt="user profile picture" className="w-10 rounded-full" />
                  <div>
                    <h4 className="text-sm font-semibold">{message.from_user_id.username}</h4>
                    <h3 className="text-sm text-gray-600">{message.text}</h3>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">{moment(message.createdAt).fromNow()}</p>
                  {
                    message.seen !== true &&
                    <div className="w-6 h-6 rounded-full bg-[#0075ff] flex items-center justify-center text-white font-semibold p-1 ml-auto mt-1">
                      <span>1</span>
                    </div>
                  }
                </div>
              </Link>
            ))
          }
        </div>
      </div>

    </div>
  )
}

export default RightSide