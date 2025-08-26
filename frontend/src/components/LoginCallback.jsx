import { useUser } from "@clerk/clerk-react"
import { useEffect } from "react";
import { useNavigate } from "react-router-dom"

const LoginCallback = () => {
  const { isLoaded, user } = useUser();
  const navigate = useNavigate();

  const userSignIn = async () => {
    if (!isLoaded) { return null };

    try {
      console.log(user)
      
    } catch (error) {
      console.log("Error")
      
    }
  }

  useEffect(() => {
    userSignIn()
  }, [isLoaded])


  return (
    <div>Loading</div>
  )
}

export default LoginCallback