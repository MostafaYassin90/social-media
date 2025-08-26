import { Outlet } from "react-router-dom"
import RightSide from "../components/RightSide"
import LeftSide from "../components/LeftSide"

const Layout = () => {
  return (
    <div className="h-screen flex gap-10 bg-gray-50">
      <LeftSide />
      <div className="layout flex-1 overflow-hidden min-xl:w-[calc(100vw-710px)]">
        <Outlet />
      </div>
      <RightSide />
    </div>
  )
}

export default Layout