import axios from "axios";
import { useEffect, useState } from "react";
import { createContext } from "react";
import toast from "react-hot-toast";


export const AppContext = createContext(null);


const AppContextProvider = ({children}) => {
  const [token, setToken] = useState(localStorage.getItem("token") ? localStorage.getItem("token") : "");
  const backend_url = import.meta.env.VITE_BACKEND_URL;
  const [userData, setUserData] = useState(null);


  // Get User Data
  const getUserData = async () => {
    try {
        const response = await axios.get(`${backend_url}/api/user/data`, {
          headers: {authorization: "Bearer " + token}
        })
        if (response.data.success) {
          setUserData(response.data.user)
        }
    } catch (error) { 
      toast.error(error.response?.data.message || error.message)
    }
  }


  useEffect(() => {
    if (token) {
      getUserData()
    }
  }, [token])


  const value = {
    backend_url: backend_url,
    token: token,
    setToken: setToken,
    userData:userData,
    getUserData:getUserData
  }
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )

}

export default AppContextProvider;