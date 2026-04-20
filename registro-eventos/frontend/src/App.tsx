import { useEffect, useRef, useState } from 'react'
import './App.css'
import Header from './components/ui/Header'
import Navbar from './components/ui/Navbar'
import Form from './modules/Form'
import "./styles/globals.css"
import ParticipantsGrid from './modules/Participants'
import CustomButton from './components/ui/Button'
import useParticipants from './hooks/useParticipants'
import type { User } from './types/user.types'


function App() {

  const { getAll } = useParticipants()

  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  const headerRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);
  const participantsRef = useRef<HTMLDivElement | null>(null);

  const sections = {
    header: headerRef,
    form: formRef,
    participants: participantsRef,
  }

  const scrollToSection = (section: keyof typeof sections) => {
    sections[section].current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  };

  const resetData = () => {
    getAll()
  }

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)

    return () => window.removeEventListener("scroll", toggleVisibility)

  }, [])

  useEffect(() => {
    getAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <section ref={headerRef}>
        <Navbar scrollToSection={scrollToSection} />
        <Header scrollToForm={() => scrollToSection('form')} />
      </section>
      <section ref={formRef} className='form-container bg-dark-surface'>
        <Form key={editingUser?.id ?? 'new'} editingUser={editingUser} onClearEditing={() => setEditingUser(null)}/>
      </section >
      <section ref={participantsRef} className='participants-section' >
        <ParticipantsGrid onEdit={setEditingUser} />
        <div className='w-full flex justify-center mt-4'>
          <CustomButton variant='secondary' size='md' onClick={() => resetData()} >Resetear Datos</CustomButton>
        </div>
      </section>
      <button onClick={() => scrollToSection("header")} className='backToTopButton' style={{ display: isVisible ? 'block' : "none" }}>
        <svg
          width="32px"
          height="42px"
          viewBox="0 0 48 48"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0h48v48H0z" fill="none" />
          <g id="Shopicon">
            <g>
              <polygon points="6.586,30.585 9.414,33.413 24,18.827 38.586,33.413 41.414,30.585 24,13.171  " />
            </g>
          </g>
        </svg>
      </button>
    </>
  )
}

export default App
