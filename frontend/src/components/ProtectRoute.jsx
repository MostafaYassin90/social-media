import { useUser } from '@clerk/clerk-react'
import { Navigate, Outlet } from 'react-router-dom'
import Loading from './Loading';

export const ProtectRoute = () => {
  const { isLoaded,  user } = useUser();

  if (!isLoaded) {
    return <Loading />; 
  }

  return (user ? <Outlet /> : <Navigate to={"/login"} replace />)

}
