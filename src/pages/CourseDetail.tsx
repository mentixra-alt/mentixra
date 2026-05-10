import { useParams, useNavigate } from 'react-router-dom'
import { coursesData } from '../data/coursesData'
import '../styles/CourseDetail.css'

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = coursesData.find((c) => c.id === parseInt(id || '1'))

  if (!course) {
    return (
      <div className="course-detail">
        <div className="course-not-found">
          <h2>Course Not Found</h2>
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Courses
          </button>
        </div>
      </div>
    )
  }

  const handleEnroll = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="course-detail">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to All Courses
      </button>

      <div className="course-hero">
        <div className="course-icon-hero">{course.icon}</div>
        <div className="course-hero-content">
          <h1>{course.name}</h1>
          <p className="course-instructor">Instructor: {course.instructor}</p>
          <p className="course-duration">Duration: {course.duration}</p>
        </div>
      </div>

      <div className="course-container">
        <div className="course-main">
          <section className="course-section">
            <h2>Course Overview</h2>
            <p className="course-description">{course.description}</p>
          </section>

          <section className="course-section">
            <h2>What You'll Learn</h2>
            <div className="learning-outcomes">
              {course.learningOutcomes.map((outcome, idx) => (
                <div key={idx} className="outcome-item">
                  <span className="checkmark">✓</span>
                  <p>{outcome}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="course-section">
            <h2>Complete Course Syllabus</h2>
            <div className="syllabus-list">
              {course.syllabus.map((topic, idx) => (
                <div key={idx} className="syllabus-item">
                  <span className="module-number">Module {idx + 1}</span>
                  <h4>{topic}</h4>
                </div>
              ))}
            </div>
          </section>

          <section className="course-section">
            <h2>Who Should Take This Course?</h2>
            <ul className="target-audience">
              <li>Beginners wanting to start their career</li>
              <li>Professionals looking to upgrade skills</li>
              <li>Students seeking industry-relevant knowledge</li>
              <li>Career changers exploring new domains</li>
            </ul>
          </section>
        </div>

        <div className="course-sidebar">
          <div className="enrollment-card">
            <h3>Ready to Enroll?</h3>
            <p className="enroll-subtitle">
              Join thousands of successful students
            </p>
            <button onClick={handleEnroll} className="enroll-button">
              Enroll Now
            </button>
            <div className="enroll-benefits">
              <p>✓ Lifetime access</p>
              <p>✓ Certificate upon completion</p>
              <p>✓ 24/7 support</p>
              <p>✓ Money-back guarantee</p>
            </div>
          </div>

          <div className="info-card">
            <h4>Course Format</h4>
            <p>Self-paced, online video lessons with practical exercises</p>
          </div>

          <div className="info-card">
            <h4>Requirements</h4>
            <p>Basic computer knowledge and internet connection</p>
          </div>

          <div className="contact-card">
            <h4>Have Questions?</h4>
            <p>Contact us at mentixra@gmail.com</p>
            <p className="phone">9361731463</p>
          </div>
        </div>
      </div>
    </div>
  )
}
