import {useUser} from "@clerk/clerk-react";
import { useContext } from "react";
import { useEffect } from 'react';
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Loading from "../components/Loading";

const UserVerify = () => {
  const {user, isSignedIn, isLoaded} = useUser();
  const {backend_url, setToken} = useContext(AppContext);
  const navigate = useNavigate()

  const verifyUserAtDB = async () => {
    console.log(user)
    const userDetails = {
      id: user.id,
      full_name: user.firstName + user.lastName,
      username: user.fullName + Math.floor(Math.random() * 100),
      email: user.emailAddresses[0].emailAddress,
      profile_picture: user.imageUrl,
    }
    try {
      const response = await axios.post(`${backend_url}/api/user/login`, userDetails);
     console.log(response)
      if (response.data.success) {
        window.localStorage.setItem("token", response.data.user.token);
        setToken(response.data.user.token);
        toast.success(response.data.message)
        navigate("/")
      }
    } catch (error) {
        toast.error(error.response?.data.message || error.message)
    }
  }

  useEffect(() => {
    if (user) {
      verifyUserAtDB()
      console.log("user verify")
    }
  }, [user])



  return (
    <Loading />
  )
}

export default UserVerify;