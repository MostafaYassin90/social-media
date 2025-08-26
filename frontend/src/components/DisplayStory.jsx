import { X } from "lucide-react"
import { useEffect, useState } from "react"

const DisplayStory = ({ story, setOpenDisplayStory }) => {
  const [progressEnd, setProgressEnd] = useState(window.innerWidth);
  const [progressStart, setProgressStart] = useState(0);


  useEffect(() => {
    if (story.media_type !== "video") {
      let start = 0;

      const id = setInterval(() => {
        start += 1
        setProgressStart(start)
        if (start >= progressEnd) {
          clearInterval(id)
          setOpenDisplayStory(false)
        }
      }, 0)

      return () => clearInterval(id)
    } 
  }, [])



  return (
    <div className={`fixed w-full h-screen p-10 inset-0 z-50 flex items-center justify-center`} style={{ backgroundColor: story.media_type === "text" ? story.background_color : "#111" }}>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-[10px] bg-gray-200">
        <div className={`absolute h-full bg-gray-800`} style={{ width: progressStart }}
        ></div>
      </div>

      {/* Close Icon */}
      <div className="absolute top-8 right-8">
        <X className="w-6 h-6 text-white cursor-pointer" onClick={() => { setOpenDisplayStory(false) }} />
      </div>

      {
        story.media_type === "text" ?
          <h3 className="text-white font-semibold text-center">{story.content}</h3>
          :
          story.media_type === "image"
            ?
            <img src={story.media_url} alt="story image" className="block w-auto h-auto max-w-[100%] max-h-[100%]" />
            :
            <video src={story.media_url} onEnded={() => {setOpenDisplayStory(false)}} controls autoPlay muted className="block w-auto h-auto max-w-[100%] max-h-[100%]" />
      }
    </div>
  )
}

export default DisplayStory