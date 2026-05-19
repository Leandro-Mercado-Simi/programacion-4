import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/globals.css"
import App from './app/App.tsx'
import { ParticipantsContextProvider } from './features/participants/context/participants.context.tsx'
import { AuthContextProvider } from './features/auth/context/auth.context.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthContextProvider>
      <ParticipantsContextProvider>
        <App />
      </ParticipantsContextProvider>
    </AuthContextProvider>
  </StrictMode>,
)
