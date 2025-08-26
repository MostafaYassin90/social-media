import {  useState } from "react"
import {  dummyUserData } from "../assets/assets"
import toast from "react-hot-toast";
import axios from "axios";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { useUser } from "@clerk/clerk-react";
import {useNavigate} from "react-router-dom"

const ProfileModel = ({setShowEdit}) => {
  const {backend_url, token} = useContext(AppContext);
  const {user} = useUser();
  const [image, setImage] = useState(null);
  const [cover, setCover] = useState(null);
  const [fullName, setFullName] = useState(dummyUserData.full_name);
  const [username, setUsername] = useState(dummyUserData.username);
  const [bio, setBio] = useState(dummyUserData.bio);
  const [location, setLocation] = useState(dummyUserData.location);
  const navigate = useNavigate()
  console.log(user)

  // OnSubmit Handler
  const updateUserHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("profile_picture", image)
    formData.append("cover_photo", cover)
    formData.append("full_name", fullName)
    formData.append("username", username)
    formData.append("bio", bio)
    formData.append("location", location)
    
    try {
        const response = await axios.post(`${backend_url}/api/user/update`,
           formData, {
          headers: {
            Authorization: "Bearer " + token
          }
        })
        if (response.data.success) {
          toast.success(response.data.message);
          navigate("/profile")
          setShowEdit(false)
        }
    } catch (error) {
      toast.error(error.response?.data.message || error.message)
    }
  }


  return dummyUserData && (
    <div className="fixed py-[20px] bg-black/80 top-0 flex items-center justify-center left-0 w-full h-screen z-50">
      <div className="h-[98%] no-scrollbar bg-white overflow-y-auto p-5 w-[50%] h-p[500px] rounded-md">
        <h2 className="font-semibold text-2xl mb-4">Edit Profile</h2>

        <div className="flex flex-col gap-5">

          {/* Image */}
          <div>
            <p className="font-medium mb-1 text-gray-700">Profile Picture</p>
            <label htmlFor="image">
                  <div className="w-20 h-20 rounded-full bg-gray-100">
                    <img src={image ? URL.createObjectURL(image) : dummyUserData.profile_picture} alt="profile picture" className="w-full h-full rounded-full" />
                  </div>
              <input type="file" id="image" onChange={(event) => { setImage(event.target.files[0]) }} hidden />
            </label>
          </div>

          {/* Cover */}
          <div>
            <p className="font-medium mb-1 text-gray-700">Cover Photo</p>
            <label htmlFor="cover">
                  <div className="w-[400px] h-[200px] overflow-hidden bg-gray-100 border border-gray-200 shadow-md cursor-pointer">
                    <img src={cover ? URL.createObjectURL(cover) : dummyUserData.cover_photo} alt="profile picture" className="w-full h-full bg-cover rounded-md" />
                  </div>
              <input type="file" id="cover" onChange={(event) => { setCover(event.target.files[0]) }} hidden />
            </label>
          </div>

          {/* fullname */}
          <div>
            <label htmlFor="name" className="w-fit text-gray-600 font-semibold">Name</label>
            <input onChange={(event) => { setFullName(event.target.value) }} value={fullName}
              className="block w-full outline-none border border-gray-400 rounded-md py-2 px-3 font-semibold text-[18px]"
              type="text" id="name" placeholder="Type Here..."
            />
          </div>

          {/* Username */}
          <div>
            <label htmlFor="username" className="w-fit text-gray-600 font-semibold">Username</label>
            <input onChange={(event) => { setUsername(event.target.value) }} value={username}
              className="block w-full outline-none border border-gray-400 rounded-md py-2 px-3 font-semibold text-[18px]"
              type="text" id="username" placeholder="Type Here..."
            />
          </div>

          {/* Bio */}
          <div>
            <label htmlFor="bio" className="w-fit text-gray-600 font-semibold">Bio</label>
            <textarea onChange={(event) => { setBio(event.target.value) }} value={bio}
              className="block w-full h-[120px] resize-none outline-none border border-gray-400 rounded-md py-2 px-3 font-semibold text-[18px]"
              type="text" id="bio" placeholder="Type Here..."
            ></textarea>
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="w-fit text-gray-600 font-semibold">Location</label>
            <input onChange={(event) => { setLocation(event.target.value) }} value={location}
              className="block w-full outline-none border border-gray-400 rounded-md py-2 px-3 font-semibold text-[18px]"
              type="text" id="location" placeholder="Type Here..."
            />
          </div>

          {/* Button */}
          <div className="py-3 flex items-center gap-5 justify-end">
            <button onClick={() => {setShowEdit(false)}}
            className="py-2 px-5 rounded-md bg-transparent border border-gray-400 text-[18px] font-medium text-gray-700 cursor-pointer">Cancel</button>
            <button onClick={updateUserHandler} type="submit" className="py-2 px-5 rounded-md bg-transparent bg-gradient-to-r from-purple-700 to-indigo-700 text-white 18font-medium cursor-pointer">Save Changes</button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ProfileModel