import { useContext, useState } from "react";
import { dummyUserData } from "../assets/assets"
import { Image, X } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import axios from "axios";


const CreatePost = () => {
  const { userData, backend_url, token } = useContext(AppContext);
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFiles = (event) => {
    const files = Array.from(event.target.files);
    setImages(files)
  }

  // Delete Image
  const deleteImage = (name) => {
    let filesData = [...images];
    filesData = filesData.filter((item) => item.name !== name);
    setImages(filesData)
  }

  // Create Post Handler
  const createPostHandler = async () => {
    setLoading(true)
    if (!content && images.length === 0) {
      setLoading(false)
      toast.error("Please Type Your Post.")
    }

    try {
      // Post Details
    const formData = new FormData();
    formData.append("content", content);
    images.forEach((image) => {
      formData.append("images", image)
    })
    formData.append("images", images);

    const response = await axios.post(`${backend_url}/api/post/create`, formData, {
      headers: { Authorization: "Bearer " + token }
    })

    if (response.data.success) {
      toast.success(response.data.message)
       setLoading(false)
       setContent("")
       setImages([])
    }

    } catch (error) {
     toast.error(error.response?.data.message || error.message) 
      setLoading(false)
    }
    
  }


  return (
    <div className="h-screen py-10 pl-10 pr-5 overflow-y-scroll no-scrollbar">

      {/* Title */}
      <div className="mb-5">
        <h3 className="text-xl font-semibold mb-2">Create Post</h3>
        <p className="text-gray-600">Share your thoughts with the world</p>
      </div>

      {/* Post Cart */}
      <div className="bg-white p-5 border border-gray-200 shadow">

        {/* UserIfo */}
        <div className="flex items-center gap-4 mb-6">
          <img src={userData.profile_picture} alt="user profile picture" className="w-14 h-14 rounded-full" />
          <div>
            <h3 className="font-bold text-[20px]">{userData.full_name}</h3>
            <p className="text-[15px] text-gray-600 font-medium">@{userData.username}</p>
            <h3></h3>
          </div>
        </div>

        {/* Content , text*/}
        <textarea onChange={(event) => { setContent(event.target.value) }} value={content}
          type="text" placeholder="what's is happening?"
          className="mb-6 block w-full resize-none h-[150px] py-2 px-3 outline-none border border-gray-300 rounded-md placeholder:text-gray-600"
        ></textarea>


        {/* Upload Image + create button */}
        <div className="flex items-center justify-between gap-4">

          <label htmlFor="image" className="w-10 h-10 border border-gray-400 rounded-md flex items-center justify-center cursor-pointer">
            <Image className="w-8 h-8 text-gray-700" />
            <input type="file" multiple id="image" hidden
              onChange={(event) => { handleFiles(event) }}
            />
          </label>

          <button 
          disabled={loading} 
          onClick={createPostHandler} 
          className={`text-white py-2 px-5 rounded-md ${loading ? "bg-[#0075ff] opacity-50 cursor-not-allowed" : "bg-[#0075ff] cursor-pointer"}`}>
            { loading ? "Loading..." : "Publish Post" }
          </button>

        </div>

        {/* display images */}
        {
          images.length > 0 &&
          <div className="grid grid-cols-2 gap-10 mt-10">
            {
              images.map((img, index) => (
                <div key={index} className="relative">
                  <img src={URL.createObjectURL(img)} alt="post image" className="border border-gray-400 rounded-md" />
                  <div onClick={() => { deleteImage(img.name) }}
                    className="absolute w-[35px] h-[35px] rounded-full flex items-center justify-center border border-red-600 top-2.5 right-2.5 cursor-pointer transition-all duration-300 group hover:bg-red-600">
                    <X className="text-red-600 transition-all duration-300 group-hover:text-white" />
                  </div>
                </div>
              ))
            }
          </div>
        }



      </div>

    </div>
  )
}

export default CreatePost