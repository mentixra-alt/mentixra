import { Link } from 'react-router-dom'
import { coursesData } from '../data/coursesData'
import '../styles/Courses.css'

export default function Courses() {
  return (
    <section className="courses" id="courses">
      <div className="courses-container">
        <div className="section-header">
          <h2>Our Professional Courses</h2>
          <p>Choose from industry-relevant courses designed for your career growth</p>
        </div>

        <div className="courses-grid">
          {coursesData.map((course) => (
            <Link
              key={course.id}
              to={`/course/${course.id}`}
              className={`course-card ${course.featured ? 'featured' : ''}`}
            >
              {course.featured && <div className="featured-badge">⭐ Featured</div>}

              <div className="course-icon">{course.icon}</div>

              <div className="course-header">
                <h3>{course.name}</h3>
              </div>

              <p className="course-description">{course.description}</p>

              <div className="course-topics">
                <h4>Topics Covered:</h4>
                <ul>
                  {course.syllabus.slice(0, 3).map((topic, idx) => (
                    <li key={idx}>• {topic}</li>
                  ))}
                  <li className="more-topics">+{course.syllabus.length - 3} more</li>
                </ul>
              </div>

              <div className="course-footer">
                <span className="view-details">View Full Syllabus →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
