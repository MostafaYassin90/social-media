import { useContext, useEffect, useState } from "react"
import { dummyStoriesData } from "../assets/assets";
import { Plus } from "lucide-react";
import moment from "moment";
import DisplayStory from "./DisplayStory";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import toast from "react-hot-toast";

const StoriesBar = ({ setShowStoryModel }) => {
  const {backend_url, token, userData} = useContext(AppContext);
  const [stories, setStories] = useState([]);
  const [openDisplayStory, setOpenDisplayStory] = useState(false)
  const [currentStory, setCurrentStory] = useState(false)
  
  // Get Stories
  const getStories = async () => {
    try {
      const response = await axios.get(`${backend_url}/api/story/stories`, {
        headers: {authorization: "Bearer " + token}
      })
      if (response.data.success) {
        setStories(response.data.stories)
      }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  }


  // displayStoryHandler
  const displayStoryHandler = (story) => {
    setOpenDisplayStory(true)
    setCurrentStory(story)
  }

  useEffect(() => {
    getStories()
  }, [])

  return (
    <div className="w-full py-10 flex gap-4 overflow-x-auto no-scrollbar">

      {/* Create Stories */}
      <div onClick={() => { setShowStoryModel(true) }} className="flex-shrink-0 w-28 h-40 bg-gradient-to-b from-gray-200 to-white border-dotted border-2 rounded-md border-[#0075ff] flex flex-col gap-2 items-center justify-center cursor-pointer">
        <div className="w-8 h-8 rounded-full border-full bg-[#0075ff] flex-none flex items-center justify-center">
          <Plus className="text-white w-6 h-6" />
        </div>
        <p className="font-semibold text-gray-700">Create Story</p>
      </div>

      {/* Display Sories */}
      {
        stories.map((story, index) => (
          <div onClick={() => { displayStoryHandler(story) }} key={index} className="flex-shrink-0 relative rounded-md w-28 h-40 bg-gradient-to-b from-indigo-600 to-purple-600 cursor-pointer">
            <img src={story.user.profile_picture} alt="user-profile-picture"
              className="absolute z-2 top-3 left-3 w-8 h-8 rounded-full"
            />
            <p className="absolute max-w-24 top-18 left-3 text-sm text-nowrap text-ellipsis overflow-hidden">{story.content}</p>
            <p className="absolute z-2 bottom-1 right-1 text-sm text-white">{moment(story.createdAt).fromNow()}</p>
            {
              story.media_type !== "text" &&
                story.media_type === "image" ? (
                <img src={story.media_url} className="absolute w-full h-full inset-0 object-cover rounded-md" />
              ) :
                (
                  <video src={story.media_url ? story.media_url : null} className="absolute w-full h-full inset-0 object-cover rounded-md" />
                )

            }
          </div>
        ))
      }

      {/* display story */}
      {
        openDisplayStory && 
        <DisplayStory 
        story={currentStory}
        setOpenDisplayStory={setOpenDisplayStory}
        setCurrentStory={setCurrentStory}
         />
      }

    </div>
  )
}

export default StoriesBar