import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import AppContextProvider from '../context/AppContext.jsx'
import './index.css'


// ClerkApi Key
const clerkApiKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!clerkApiKey) {
  throw new Error("Missing Publishable Key")
}

createRoot(document.getElementById('root')).render(
  <ClerkProvider publishableKey={clerkApiKey}>
    <AppContextProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppContextProvider>
  </ClerkProvider>

)
