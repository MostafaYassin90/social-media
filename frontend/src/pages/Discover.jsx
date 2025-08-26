import { useContext, useEffect, useState } from "react"
import { dummyConnectionsData } from "../assets/assets";
import { Search } from "lucide-react";
import { UserCard } from "../components/UserCard";
import { useUser } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import axios from "axios";
import { AppContext } from "../../context/AppContext";

const Discover = () => {
  const {token, backend_url, useData} = useContext(AppContext);
  const [allUsers, setAllUsers] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [filteringUsers, setFilteringUsers] = useState([]);

  // Get All Users
  const getAllUsers = async () => {
    try {
      const response = await axios.get(`${backend_url}/api/user/all-users`, {
        headers: {Authorization: "Bearer " + token}
      })
      if (response.data.success) {
        console.log(response)
        setAllUsers(response.data.users)
      }
    } catch (error) {
        toast.error(error.response?.data.message || error.message)
    }
  }

  // Apply User Filtering By Search Value
  const applyFilteringUser = () => {
    let usersData = [...allUsers];
    if (searchValue !== "") {
      usersData = usersData.filter((user) => 
      user.full_name.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.username.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.bio.toLowerCase().includes(searchValue.toLowerCase())  ||
      user.location.toLowerCase().includes(searchValue.toLowerCase())  
      )
      setFilteringUsers(usersData)
    } else {
      setFilteringUsers(usersData)
      console.log("here")
      console.log(usersData)
    }
  }

  useEffect(() => {
    getAllUsers()
  }, []);

  useEffect(() => {
    if (allUsers) {
      applyFilteringUser()
      console.log("here")
    }
  }, [searchValue, allUsers, useData]);

  return (
    <div className="py-10 pl-10 pr-5 h-screen overflow-y-auto no-scrollbar">

      {/* Title */}
      <div className="mb-5">
        <h3 className="text-xl font-semibold mb-2">Discover People</h3>
        <p className="text-gray-600">Connect with amazing people and grow your network</p>
      </div>

      {/* Search Button */}
      <div className="bg-white border border-gray-200 rounded-md shadow-md p-5">
        <div className="w-full flex items-center gap-2 border border-gray-300 rounded-md px-2 py-3">
          <Search className="text-gray-600 w-10"/>
          <input onChange={(event) => {setSearchValue(event.target.value)}} value={searchValue}
            className="blcok w-full outline-none placeholder:text-gray-400"
            type="text" placeholder="Search people by name, username, bio, or location..." />
        </div>
      </div>

      {/* Display Users */}
      <div className="grid grid-col-1 md:grid-cols-2 lg:grid-col-3 gap-10 mt-10">
        {
         allUsers && filteringUsers.map((user, index) => (
            <UserCard user={user} key={index} getAllUsers={getAllUsers}/>
          ))
        }
      </div>

    </div>
  )
}

export default Discover