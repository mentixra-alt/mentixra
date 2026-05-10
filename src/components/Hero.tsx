import '../styles/Hero.css'

export default function Hero() {
  const scrollToCourses = () => {
    const element = document.getElementById('courses')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="fade-in">Learn. Grow. Transform.</h1>
          
           <p className="fade-in-delay" style={{fontSize:"50px",color:"orange",fontWeight:"bold"}}>
            Online training courses

          </p>
          <p className="fade-in-delay">
            Empowering Minds. Building Futures.
          </p>
          <p className="hero-subtitle fade-in-delay-2">
            Master In-Demand Skills with Expert Instructors from Tamil Nadu's Leading EdTech Platform
          </p>
          <button className="hero-cta" onClick={scrollToCourses}>
            Explore Courses
          </button>
        </div>
        <div className="hero-image">
          <div className="animated-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
            <div className="shape shape-4"></div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="chevron"></div>
        <div className="chevron"></div>
        <div className="chevron"></div>
      </div>
    </section>
  )
}
