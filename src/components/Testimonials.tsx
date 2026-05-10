import '../styles/Testimonials.css'

interface Testimonial {
  name: string
  location: string
  course: string
  image: string
  text: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Prakash',
    location: 'Chennai, TN',
    course: 'Full Stack Web Development',
    image: '👨‍💼',
    text: 'Mentixra transformed my career completely. The Full Stack course provided hands-on experience with real-world projects. Within 3 months of completing the course, I landed a senior developer position. The instructor Rajesh Kumar explains complex concepts in such a clear manner that even difficult topics became easy to understand.',
  },
  {
    name: 'Divya Menon',
    location: 'Bangalore, KA',
    course: 'Digital Marketing Mastery',
    image: '👩‍💼',
    text: 'This course gave me all the skills I needed to excel in digital marketing. The practical case studies and real-world applications made learning engaging. I implemented the SEO strategies learned here and increased my company website traffic by 300%. The mentorship from Arun Menon was invaluable.',
  },
  {
    name: 'Priya Sharma',
    location: 'Hyderabad, TG',
    course: 'AI & Artificial Intelligence Fundamentals',
    image: '👩‍🔬',
    text: 'Dr. Suresh Nath\'s AI course is exceptional. The way complex algorithms are broken down makes them comprehendible. After completing this course, I secured a position as an AI/ML Engineer at Microsoft with a competitive package. The practical projects and real-world applications really helped me stand out during interviews.',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-container">
        <div className="section-header">
          <h2>Success Stories</h2>
          <p>Learn how our students transformed their careers</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar">{testimonial.image}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p className="location">{testimonial.location}</p>
                </div>
              </div>

              <p className="testimonial-text">"{testimonial.text}"</p>

              <p className="course-badge">{testimonial.course}</p>
            </div>
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat">
            <h3>500+</h3>
            <p>Students Trained</p>
          </div>
          <div className="stat">
            <h3>100%</h3>
            <p>Development Support</p>
          </div>
          <div className="stat">
            <h3>50+</h3>
            <p>Expert Trainers</p>
          </div>
        </div>

        <div className="why-choose-mentixra">
          <h2>Why Choose Mentixra?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>Expert instructors with industry experience</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>Industry-relevant curriculum</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>24/7 online access to course materials</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>Live doubt clearing sessions</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>Job placement assistance</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>Certificate upon completion</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>Lifetime access to course updates</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <p>Money-back guarantee if not satisfied</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
