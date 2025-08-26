import { useContext, useEffect, useState } from "react"
import StoriesBar from "../components/StoriesBar"
import StoryModel from "../components/StoryModel";
import PostCard from "../components/PostCard";
// import { dummyPostsData } from "../assets/assets";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../context/AppContext";


const Feed = () => {
  const { backend_url, token } = useContext(AppContext)
  const [showStoryModel, setShowStoryModel] = useState(false);
  const [allPosts, setAllPosts] = useState([]);


  // Get All Posts
  const getALLPosts = async () => {
    try {
      const response = await axios.get(`${backend_url}/api/post/all-posts`, {
        headers: {Authorization: "Bearer " + token}
      })
      if (response.data.success) {
        setAllPosts(response.data.posts)
        console.log(response)
      }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  }

  useEffect(() => {
    getALLPosts()
  }, []);



  return (
    <div className="h-screen overflow-y-scroll no-scrollbar w-full pl-10 pr-5">
      {showStoryModel && <StoryModel setShowStoryModel={setShowStoryModel} />}
      <StoriesBar showStoryModel={showStoryModel} setShowStoryModel={setShowStoryModel} />

      <div className="flex flex-col gap-6">
        {
          allPosts.map((post, index) => (
            <PostCard post={post} key={index} getALLPosts={getALLPosts}/>
          ))
        }
      </div>

    </div>
  )
}

export default Feed