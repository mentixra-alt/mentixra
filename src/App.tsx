import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Courses from './components/Courses'
import CourseDetail from './pages/CourseDetail'
import Enrollment from './pages/Enrollment'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Modal from './components/Modal'

function AppContent() {
  const [showModal, setShowModal] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const timer = setTimeout(() => {
      // Only show modal on homepage
      if (location.pathname === '/') {
        setShowModal(true)
      }
    }, 5000)

    return () => clearTimeout(timer)
  }, [location.pathname])

  const closeModal = () => setShowModal(false)

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Courses />
            <Testimonials />
            <Contact />
          </>
        } />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/enroll" element={<Enrollment />} />
      </Routes>
      <Footer />
      {showModal && location.pathname === '/' && <Modal onClose={closeModal} />}
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
