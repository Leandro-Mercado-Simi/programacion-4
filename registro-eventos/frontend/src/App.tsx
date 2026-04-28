import { useEffect } from 'react'
import './App.css'
import Navbar from './components/ui/Navbar'
import "./styles/globals.css"
import useParticipants from './hooks/useParticipants'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import FormPage from './pages/FormPage'
import ParticipantsPage from './pages/ParticipantsPage'


function App() {

  const { getAll } = useParticipants()

  useEffect(() => {
    getAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className='app'>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/nuevo' element={<FormPage key={"new"} />} />
        <Route path='/editar/:id' element={<FormPage key={"edit"} />} />
        <Route path="/participantes" element={<ParticipantsPage />} />
      </Routes>
    </div>
  )
}

export default App
