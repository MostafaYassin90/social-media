import { AlignLeft, ArrowLeft, Sparkle, Upload } from "lucide-react"
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";

const StoryModel = ({ setShowStoryModel }) => {
  const { backend_url, token, userData } = useContext(AppContext);
  const colors = ["#4f46e5", "#7c3aed", "#db2777", "#e11d48", "#ca8a04", "#0d9488"];
  const [mode, setMode] = useState("text");
  const [bgColor, setBgColor] = useState("#4f46e5");
  const [content, setContent] = useState("");
  const [media, setMedia] = useState(null);
  const [mediaPrevire, setMediaPreview] = useState(null);
  const navigate = useNavigate()

  // Media Handler
  const mediaHandler = (event) => {
    const file = event.target.files[0];
    setMedia(file);
    setContent("");
    setMediaPreview(URL.createObjectURL(file));
    setMode(file.type.startsWith("image") ? "image" : "video");
    console.log(file)
  }

  // Add Stroy
  const addStoryHandler = async () => {
    if (content === "" && !media) {
      toast.error("Please Create Your Story.")
    }
    const formData = new FormData();
    formData.append("content", content);
    formData.append("media", media),
      formData.append("media_type", mode),
      formData.append("background_color", bgColor)

    try {
      const response = await axios.post(`${backend_url}/api/story/add`, formData, {
        headers: { Authorization: "Bearer " + token }
      })
      if (response.data.success) {
        toast.success(response.data.message)
        setShowStoryModel(false)
        console.log(response)
      }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }

  }

  return (
    <div className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-black/70 z-50">
      <div className="w-full md:w-[450px] h-auto">

        {/* Head */}
        <div className="flex items-center mb-5">
          <ArrowLeft className="w-8 text-white font-bold cursor-pointer" onClick={() => { setShowStoryModel(false) }} />
          <h1 className="flex-1 text-center text-gray-100">Create Story</h1>
        </div>

        {/* TextArea */}
        <div className="w-full h-[400px] rounded-md overflow-hidden" style={{ backgroundColor: bgColor }}>
          {
            mode === "text"
              ?
              <textarea onChange={(event) => { setContent(event.target.value) }} value={content}
                type="text" placeholder="What's on your mind?"
                className={`block w-full h-full p-5 placeholder:text-gray-400 rounded-md resize-none outline-none text-gray-100`}></textarea>
              :
              <div className="w-full h-full flex items-center">
                {media?.type.startsWith("image") && mediaPrevire
                  ?
                  (
                    <img src={mediaPrevire} alt="story image" className="w-full object-contain" />
                  )
                  :
                  (
                    <video src={mediaPrevire} controls className="w-full object-contain" />
                  )}
              </div>
          }
        </div>
        {/* Colors */}
        <ul className="flex items-center gap-2 my-4 ml-2">
          {
            colors.map((item, index) => (
              <li onClick={() => { setBgColor(item) }}
                style={{ backgroundColor: item }}
                key={index} className={`inline-block w-6 h-6 rounded-full border border-gray-100 cursor-pointer`}></li>
            ))
          }
        </ul>

        {/* Button */}
        <div className="my-5 flex items-center gap-4">
          <button onClick={() => { setMode("text"); setMedia(null); setMediaPreview(null); }} className={`flex-1 py-2.5 px-2.5 rounded-md flex items-center justify-center gap-1 cursor-pointer ${mode === "text" ? "bg-white text-black" : "bg-[#171717] text-white"}`}>
            <AlignLeft className="w-4" />
            Text
          </button>
          <label htmlFor="media" className="flex items-center justify-center flex-1">
            <div className={`flex-1 py-2.5 px-2.5 rounded-md flex items-center justify-center gap-1 cursor-pointer ${mode === "image" || mode === "video" ? "bg-white text-black" : "bg-[#171717] text-white"}`}>
              <Upload className="w-4" />
              <span>Photo/Video</span>
            </div>
            <input type="file" id="media" hidden onChange={(event) => { mediaHandler(event) }} />
          </label>
        </div>

        {/* Create Story */}
        <button onClick={() =>
          toast.promise(addStoryHandler(), {
            loading: "Saving...",
            success: <p>Story Added</p>,
            error: (error) => <p>{error.message}</p>
          })
        } className="flex w-full text-white py-2.5 px-3 rounded-md items-center justify-center gap-1 bg-gradient-to-r from-indigo-600 to-purple-600 cursor-pointer">
          <Sparkle className="w-4" />
          Create Story
        </button>

      </div>
    </div>
  )
}

export default StoryModel