import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/globals.css"
import App from './App.tsx'
import { ParticipantsContextProvider } from './context/ParticipantsContext/index.tsx'
import { BrowserRouter } from 'react-router-dom'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ParticipantsContextProvider>
        <App />
      </ParticipantsContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
