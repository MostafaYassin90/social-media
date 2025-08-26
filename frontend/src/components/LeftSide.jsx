import { Link, useLocation, useNavigate } from "react-router-dom"
import { assets, menuItemsData } from "../assets/assets"
import { CirclePlus, LogOut, StepForward } from "lucide-react"
import { useUser, UserButton, useClerk } from "@clerk/clerk-react"
import { useContext, useState } from "react"
import { AppContext } from "../../context/AppContext"


const LeftSide = () => {
  const currentLocation = useLocation().pathname;
  const [showLeftSide, setShowLeftSide] = useState(true)
  const { user } = useUser();
  const {userData} = useContext(AppContext);
  const { signOut } = useClerk();
  const navigate = useNavigate();


  const logoutHandler = () => {
    signOut()
    navigate("/")
  }


  return userData && (
    <div className={`h-screen min-xl:relative max-xl:absolute max-xl:z-50`}>

      {/* Arrow For Open And Close Sidebar */}
      <div onClick={() => {setShowLeftSide((prev) => !prev)}}
      className="absolute  h-8 w-8 bg-[#0075ff] text-white right-[-32px] top-[48px] flex items-center justify-center cursor-pointer rounded-tr-md rounded-br-md">
        <StepForward />
      </div>

      <div className={`h-screen border-r overflow-hidden bg-white border-b border-gray-200 transition-all duration-300  ${showLeftSide ? "w-[250px]" : "w-0"} `}>
        {/* Logo */}
        <div className="h-[50px] py-1 px-3 border-b border-gray-300">
          <img src={assets.logo} alt="logo" className="h-10" />
        </div>
        <div className="h-[calc(100%-50px)] flex flex-col justify-between">
          <div>
            {/* Links */}
            <div className="px-3 py-5">
              <ul className="flex flex-col gap-3">
                {
                  menuItemsData.map((link, index) => (
                    <li key={index}>
                      <Link to={link.to}
                        className={`flex items-center gap-2 py-2.5 px-2.5 rounded-md ${link.to === currentLocation && "bg-gray-100"}`}>
                        <span><link.Icon className={`w-5  ${link.to === currentLocation && "text-[#4f39f6]"}`} /></span>
                        <p className={`${link.to === currentLocation && "text-[#4f39f6] font-semibold"}`}>{link.label}</p>
                      </Link>
                    </li>
                  ))
                }
              </ul>
            </div>

            {/* Create Post */}
            <Link to={"/create-post"} className="block px-3">
              <button className="flex items-center gap-2 bg-primary text-white py-2.5 px-3 justify-center rounded-md w-full cursor-pointer">
                <span><CirclePlus /></span>
                <span>Create Post</span>
              </button>
            </Link>
          </div>

          {/* Display User Data */}
          <div className="px-3 py-3 border-t border-gray-400 flex items-center justify-between">
            {/* User Data */}
            <div className="flex items-center gap-2">
              {/* <UserButton /> */}
              <img src={userData.profile_picture} alt="user profile picture" className="w-8 h-8 rounded-full" />
              <div>
                <p className="text-sm font-semibold">{userData.full_name}</p>
                <p className="text-sm medium text-gray-600">{`@${userData.username}`}</p>
              </div>
            </div>

            {/* Logout */}
            <span>
              <LogOut className="text-gray-700 cursor-pointer"
                onClick={logoutHandler}
              />
            </span>
          </div>

        </div>
      </div>

    </div>
  )
}

export default LeftSide;
