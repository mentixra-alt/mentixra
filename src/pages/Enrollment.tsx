import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { useNavigate } from 'react-router-dom'
import { coursesData } from '../data/coursesData'
import '../styles/Enrollment.css'

interface EnrollmentForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  course: string
  experience: string
  message: string
}

export default function Enrollment() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<EnrollmentForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    course: coursesData[0].id.toString(),
    experience: 'beginner',
    message: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (publicKey) {
      emailjs.init(publicKey)
    }
  }, [])

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setSubmitMessage('')

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const recipientEmail = import.meta.env.VITE_EMAILJS_RECIPIENT_EMAIL

      if (!serviceId || !templateId) {
        throw new Error('EmailJS credentials not configured')
      }

      const selectedCourse = coursesData.find(
        (c) => c.id === parseInt(formData.course)
      )

      const templateParams = {
        to_email: recipientEmail,
        student_name: `${formData.firstName} ${formData.lastName}`,
        student_email: formData.email,
        student_phone: formData.phone,
        selected_course: selectedCourse?.name,
      }

      const result = await emailjs.send(
        serviceId,
        templateId,
        templateParams
      )

      if (result.status === 200) {
        setSuccess(true)
        setSubmitMessage(
          'Thank you for your interest! We will contact you soon at ' +
            formData.email
        )
        setTimeout(() => {
          navigate('/')
        }, 3000)
      }
    } catch (error) {
      setSuccess(false)
      setSubmitMessage(
        'Error submitting form. Please contact us at mentixra@gmail.com or call 9361731463'
      )
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="enrollment-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>

      <div className="enrollment-container">
        <div className="enrollment-header">
          <h1>Enroll in a Course</h1>
          <p>Join thousands of successful students at Mentixra</p>
        </div>

        <div className="enrollment-wrapper">
          <div className="enrollment-form-section">
            <form onSubmit={handleSubmit} className="enrollment-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter your first name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter your last name"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="course">Select Course *</label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    {coursesData.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.name} - {course.duration}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="experience">Experience Level</label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="message">Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your learning goals or any questions..."
                    rows={4}
                  />
                </div>
              </div>

              {submitMessage && (
                <div className={`form-message ${success ? 'success' : 'error'}`}>
                  {submitMessage}
                </div>
              )}

              <button
                type="submit"
                className="submit-button"
                disabled={isLoading}
              >
                {isLoading ? 'Submitting...' : 'Submit Enrollment'}
              </button>

              <p className="form-note">
                We will contact you at the provided email and phone number within 24 hours.
              </p>
            </form>
          </div>

          <div className="enrollment-info">
            <div className="contact-info">
              <h3>Need Help?</h3>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:mentixra@gmail.com">mentixra@gmail.com</a>
              </p>
              <p>
                <strong>Phone:</strong>{' '}
                <a href="tel:9361731463">9361731463</a>
              </p>
              <p className="contact-hours">
                Available Monday - Saturday, 9 AM - 6 PM IST
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
