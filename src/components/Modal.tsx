import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import '../styles/Modal.css'

interface FormData {
  name: string
  email: string
  phone: string
  course: string
}

const COURSES = [
  'Full Stack Web Development',
  'Data Science',
  'Machine Learning',
  'Digital Marketing Mastery',
  'UI/UX Design Professional',
  'Python Programming',
  'Java Programming',
  'Mobile App Development with Flutter',
  'React Native App Development',
  'SQL & Database Management',
  'SAP Enterprise Resource Planning',
  'AI & Artificial Intelligence Fundamentals',
  'Cloud Computing with AWS',
  'Microsoft Azure Cloud',
]

export default function Modal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    course: 'Full Stack Web Development',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Initialize EmailJS once when component mounts
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (publicKey) {
      emailjs.init(publicKey)
    }
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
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
    setMessage('')

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const recipientEmail = import.meta.env.VITE_EMAILJS_RECIPIENT_EMAIL

      if (!serviceId || !templateId) {
        throw new Error('EmailJS credentials not configured')
      }

      const templateParams = {
        to_email: recipientEmail,
        student_name: formData.name,
        student_email: formData.email,
        student_phone: formData.phone,
        selected_course: formData.course,
      }

      const result = await emailjs.send(
        serviceId,
        templateId,
        templateParams
      )

      if (result.status === 200) {
        setMessage(
          '✓ Thank you! We will contact you soon.'
        )
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            course: 'Full Stack Web Development',
          })
          onClose()
        }, 2000)
      }
    } catch (error) {
      setMessage(
        'Error sending request. Please call us at 9361731463 or email mentixra@gmail.com'
      )
      console.error('Email error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-header">
          <h2>🎓 Start Your Learning Journey!</h2>
          <p>Get instant access to course details and special offers</p>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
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

          <div className="form-group">
            <label htmlFor="course">Interested Course *</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          {message && (
            <div
              className={`message ${
                message.includes('✓') ? 'success' : 'error'
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Sending...' : 'Get Free Course Details'}
          </button>

          <p className="form-disclaimer">
            We'll send course details and special offers to your email and
            phone.
          </p>
        </form>
      </div>
    </div>
  )
}
