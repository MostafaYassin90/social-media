import { Star } from "lucide-react";
import { assets } from "../assets/assets";
import { SignIn, useUser } from "@clerk/clerk-react";
import { useState } from "react";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";


export const Login = () => {
  const {user, isSignedIn, isLoaded} = useUser();
  const {token, setToken} = useContext(AppContext);
  const navigate = useNavigate();

  const logoutUserHandler = () => {
    window.localStorage.removeItem("token")
    setToken("")
    navigate("/")
  }

  useState(() => {
    if (!user && !isSignedIn && isLoaded && token !== "") {
      logoutUserHandler()
    }
  }, [user, isSignedIn, isLoaded])
 
  return (
    <div className="px-[3vw] sm:px-[4vw] md:px-[5vw] lg:px-[7vw]">
      {/* BackGround Image */}
      <img src={assets.bgImage} alt="background image" className="absolute top-0 left-0 w-full h-full -z-1" />
      <div className="relative py-10 min-h-screen">

        {/* Logo */}
        <div>
          <img src={assets.logo} alt="logo" className="" />
        </div>

        {/* Content */}
        <div className="mt-12 flex flex-col min-[910px]:flex-row gap-10 items-center justify-center">

          {/* LeftSide */}
          <div className="w-full min-[910px]:flex-1 flex max-[910px]:items-center flex-col gap-2">
            <div className="flex items-center gap-2">
              <img src={assets.group_users} alt="group user" className="h-8 md:h-10" />
              <div>
                <div className="flex items-center gap-1">
                  {Array(5).fill(0).map((_, i) => (<Star key={i} className="w-4 text-amber-500 fill-amber-500" />))}
                </div>
                <p className="text-sm text-[#1E1A4D] font-medium  ">Used by 12k+ developers</p>
              </div>
            </div>
            <h1 className="text-4xl md:text-4xl xl:text-6xl font-bold text-[#1E1A4D]">More than just friends truly connect</h1>
            <p className="text-xl font-medium text-[#1E1A4D]">connect with global community on pingup.</p>
          </div>

          {/* RightSide */}
          <div className="flex-1 flex justify-end">
            <SignIn fallbackRedirectUrl={"/user-verify"}/>
          </div>


        </div>


      </div>
    </div>
  )
}
export default Login;