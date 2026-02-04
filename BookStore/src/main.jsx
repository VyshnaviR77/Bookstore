import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import Contextshare from './context/Contextshare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    < BrowserRouter>
      <GoogleOAuthProvider clientId="1054183190554-r7vvipvs45ctl2uk9154g79i4q141t72.apps.googleusercontent.com">
        <Contextshare> <App /></Contextshare>
      </GoogleOAuthProvider>

    </BrowserRouter>
  </StrictMode>,
)
