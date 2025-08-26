import { Loader } from "lucide-react"

const Loading = () => {
  return (
    <div className="h-screen fiexd top-0 left-0 w-full bg-black/30 z-20 flex items-center justify-center">
      <Loader className="spinner relative z-30" />
    </div>
  )
}

export default Loading