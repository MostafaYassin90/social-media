import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import { ProtectRoute } from "./components/ProtectRoute"
import Login from "./pages/Login"
import Layout from "./pages/Layout"
import Feed from "./pages/Feed"
import Messages from "./pages/Messages"
import Connection from "./pages/Connection"
import Discover from "./pages/Discover"
import Profile from "./pages/Profile"
import ChatBox from "./pages/ChatBox"
import CreatePost from "./pages/CreatePost"
import UserVerify from "./pages/UserVerify"

const App = () => {


  return (
    <div className="app">
      <Toaster />

      <Routes>

        {/* Public Route */}
        <Route path="/login" element={<Login />} />
        <Route path="/user-verify" element={<UserVerify />} />
        {/* <Route path="/login-callback" element={<LoginCallback />} /> */}

        {/* Protected Routes */}
        <Route element={<ProtectRoute />}>
          <Route path="/" element={<Layout />} >
            <Route index element={<Feed />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:userId" element={<ChatBox />} />
            <Route path="connections" element={<Connection />} />
            <Route path="discover" element={<Discover />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/:profileId" element={<Profile />} />
            <Route path="create-post" element={<CreatePost />} />
          </Route>
        </Route>

      </Routes>

    </div>
  )
}

export default App