import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/globals.css"
import App from './App.tsx'
import { ParticipantsContextProvider } from './context/ParticipantsContext/index.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ParticipantsContextProvider>
      <App />
    </ParticipantsContextProvider>
  </StrictMode>,
)
