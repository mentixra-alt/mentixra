import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { coursesData } from '../data/coursesData'
import '../styles/Header.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const handleLogoClick = () => {
    navigate('/')
    setIsMenuOpen(false)
  }

  const searchResults = searchQuery.trim()
    ? coursesData.filter((course) =>
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  const handleCourseSelect = (courseId: number) => {
    navigate(`/course/${courseId}`)
    setSearchQuery('')
    setSearchOpen(false)
    setIsMenuOpen(false)
  }

  const isHomePage = location.pathname === '/'

  return (
    <header className="header">
      <div className="header-container">
        <button className="logo" onClick={handleLogoClick}>
          <img src="/mentixra-logo.png" alt="Mentixra Logo" />
          <span>Mentixra</span>
        </button>

        <div className="header-search">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchOpen(true)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>

            {searchOpen && searchQuery && (
              <div className="search-results">
                {searchResults.length > 0 ? (
                  searchResults.map((course) => (
                    <button
                      key={course.id}
                      className="search-result-item"
                      onClick={() => handleCourseSelect(course.id)}
                    >
                      <strong>{course.name}</strong>
                    </button>
                  ))
                ) : (
                  <div className="search-no-results">No courses found</div>
                )}
              </div>
            )}
          </div>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          {isHomePage && (
            <>
              <button onClick={() => scrollToSection('courses')}>
                Courses
              </button>
              <button onClick={() => scrollToSection('testimonials')}>
                Testimonials
              </button>
              <button onClick={() => scrollToSection('contact')}>
                Contact
              </button>
            </>
          )}
          <button
            className="enroll-btn-nav"
            onClick={() => {
              navigate('/enroll')
              setIsMenuOpen(false)
            }}
          >
            Enroll Now
          </button>
          <a href="tel:9361731463" className="cta-button">
            📞 Call
          </a>
        </nav>
      </div>
    </header>
  )
}
