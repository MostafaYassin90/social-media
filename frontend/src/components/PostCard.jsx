// import {  dummyUserData } from "../assets/assets"
import { BadgeCheck, Heart, MessageCircle, Share2 } from "lucide-react";
import moment from "moment";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import axios from "axios";

const PostCard = ({post, getALLPosts}) => {
  // const currentUser = dummyUserData;
  const {backend_url, token, userData} = useContext(AppContext); 
  const navigate = useNavigate();


  // Like POst Handler
  const likePostHandler = async (id) => {
    try {
    const response = await axios.post(`${backend_url}/api/post/like`,{postId: id}, {
      headers: {Authorization: "Bearer " + token}
    });
    if (response.data.success) {
      toast.success(response.data.message)
      getALLPosts()
    }      
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  }


  return (
    <div className="flex flex-col gap-10 no-scrollbar">
      
       
          <div className="bg-white rounded-xl p-5">

            {/* User Details */}
            <div onClick={() => {navigate(`/profile/${post.user._id}`)}} className="flex items-center gap-4 cursor-pointer w-fit">
              <img src={post.user.profile_picture} alt="user profile picture" className="w-10 rounded-full" />
              <div>
                <h3 className="flex items-center gap-1"> <span className="font-semibold">{post.user.full_name} </span> <span><BadgeCheck className="h-5 text-[#0075ff]" /></span> </h3>
                <p className="text-sm text-gray-600">@{post.user.username} . {moment(post.createdAt).fromNow()}</p>
              </div>
            </div>

            {/* Post Details */}
            <div>
              {post.content &&
                <p className="text-[15px] font-medium text-gray-700 py-4">
                  {
                    post.content.split(" ").map((word, index) => {
                      if (word.startsWith("#")) {
                        return <span key={index} className="text-[#0075ff] font-bold">{word + " "}</span>
                      } else {
                        return word + " "
                      }
                    })
                  }
                </p>
              }
              {
                post.image_urls.length > 0 && (
                  <div className={`${post.image_urls > 0 ? "grid grid-cols-2" : "grid grid-cols-1"} py-4`}>
                    {
                      post.image_urls.map((img, index) => (
                        <img src={img} alt="post picture" key={index} className="w-full max-w-full rounded-xl" />
                      ))
                    }
                  </div>
                )
              }
            </div>

            {/* Post Actions */}
            <div className="flex items-center gap-5 text-gray-600 border-t border-gray-400 pt-4">
              <div onClick={() => {likePostHandler(post._id)}}
              className={`${post.likes_count.includes(userData._id) && "text-red-500 fill-red-500"} flex items-center gap-2 cursor-pointer`}>
                <Heart className={`w-5 ${post.likes_count.includes(userData._id) && "text-red-500 fill-red-500"}`}/>
                <span>{post.likes_count.length}</span>
              </div>
              <div className="flex items-center gap-2 cursor-pointer">
                <MessageCircle className="w-5" />
                <span>7</span>
              </div>
              <div className="flex items-center gap-2 cursor-pointer">
                <Share2 className="w-5" />
                <span>12</span>
              </div>
            </div>

          </div>
        
      
    </div>
  )
}

export default PostCard;