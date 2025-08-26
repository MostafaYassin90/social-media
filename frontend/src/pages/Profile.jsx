import { Link, useParams } from "react-router-dom";
import { dummyPostsData, dummyUserData } from "../assets/assets";
import { assets } from "../assets/assets";
import { BadgeCheck, Calendar, MapPin, SquarePen } from "lucide-react";
import moment from "moment";
import PostCard from "../components/PostCard";
import { useContext, useEffect, useState } from "react";
import ProfileModel from "../components/ProfileModel";
import { useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";

const Profile = () => {
  const { profileId } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const {userData, backend_url, token} = useContext(AppContext);
  const [showEdit, setShowEdit] = useState(false);
  const [currentTab, setCurrentTab] = useState("posts");

  // Get User
  const getUser = async () => {
    const response = await axios.post(`${backend_url}/api/user/profile`, {profileId: !profileId ? userData._id : profileId }, {
      headers: {Authorization: "Bearer " + token}
    })
    if (response.data.success) {
      setUser(response.data.user)
      setPosts(response.data.posts)
    }
  }

  useEffect(() => {
    getUser()
  }, [])

  return user && (
    <div className="h-screen py-10 pl-10 pr-5 overflow-y-scroll no-scrollbar">

      {/* User Info */}
      <div className="min-h-[500px] bg-white border border-gray-200 rounded-xl overflow-hidden">


        {/* Profile + cover */}
        <div className="relative">
          <img src={user.cover_photo ? user.cover_photo : assets.bgImage} alt="user cover photo" className="w-full h-[250px] object-cover" />
          <img src={user.profile_picture} alt="user profile picture" className="absolute bottom-0 translate-y-[50%] left-10 w-24 h-24 rounded-full border-4 border-white shadow-xl" />
        </div>

        {/* User Detail */}
        <div className="pt-[30px] pr-[40px] pb-[20px] pl-[140px] ">

          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="flex items-center gap-2 font-bold text-[20px]">{user.full_name} <BadgeCheck className="text-[#0075ff]" /></h2>
              <h3 className="text-gray-600 font-semibold">@{user.username ? user.username : "Add Username"}</h3>
            </div>
            {
              !profileId &&
              <button onClick={() => { setShowEdit(true) }} className="flex items-center gap-2 cursor-pointer border-2 border-gray-200 rounded-md py-2 px-5 font-semibold">
                <SquarePen className="w-4" />Edit
              </button>
            }
          </div>
          <p className="text-gray-600 font-medium mb-4">{user.bio}</p>
          <div className="flex items-center gap-5 border-b border-gray-200 pb-4">
            <div className="flex items-center gap-2 text-[15px] font-medium text-gray-600"> <MapPin className="w-4" /> {user.location ? user.location : "Add Location"}</div>
            <div className="flex items-center gap-2 text-[15px] font-medium text-gray-600"> <Calendar className="w-4" /> {moment(user.createdAt).fromNow()}</div>
          </div>

          {/* user posts + followers + following */}
          <div className="py-4 flex items-center gap-5 text-[15px] text-gray-700 font-medium">
            <div><span className="font-semibold text-[#171717] text-[18px] pr-1">{posts.length}</span> Posts</div>
            <div><span className="font-semibold text-[#171717] text-[18px] pr-1">{user.followers.length}</span> Followers</div>
            <div><span className="font-semibold text-[#171717] text-[18px] pr-1">{user.following.length}</span> Following</div>
          </div>

        </div> {/* User Detail */}

      </div> {/* User Info */}

      {/* Tabs */}
      <div className="bg-white flex items-center gap-5 border border-gray-200 rounded-md  mt-8 py-1.5 px-3 w-fit mx-auto">
        {
          ["posts", "media", "likes"].map((tab) => (
            <button key={tab} onClick={() => { setCurrentTab(tab) }}
              className={`py-2 px-12 rounded-md cursor-pointer transition-colors duration-300 ${currentTab === tab && "bg-[#0075ff] text-white"}`}
            >{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
          ))
        }
      </div>

      {/* Posts */}
      {
        currentTab === "posts" &&
        <div className="flex flex-col gap-6 mt-8">
          {
            posts.map((post, index) => (
              <PostCard post={post} key={index} />
            ))
          }
        </div>
      }

      {
        currentTab === "media" &&
        <div className="grid grid-cols-3 gap-5 mt-8">
          {
            posts.filter((item) => item.image_urls.length > 0).map((post) => (
              post.image_urls.map((img, index) => (
                <Link target="_blank" to={img} className="inline-block w-full rounded-md relative overflow-hidden">
                  <img src={img} alt="post picture" key={index} className="block w-full object-cover"/>
                </Link>
              ))
            ))
          }
        </div>
      }

      {/* Show Edit Profile */}
      {
        showEdit && <ProfileModel setShowEdit={setShowEdit}/>
      }
    </div>
  )
}

export default Profile