import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Mentixra</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#courses">Courses</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Courses</h4>
            <ul>
              <li><a href="#courses">Full Stack Development</a></li>
              <li><a href="#courses">Data Science</a></li>
              <li><a href="#courses">Digital Marketing</a></li>
              <li><a href="#courses">UI/UX Design</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <a href="tel:9361731463">📞 9361731463</a>
              </li>
              <li>
                <a href="mailto:mentixra@gmail.com">✉️ mentixra@gmail.com</a>
              </li>
              <li>📍 Online Platform</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Instagram</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Mentixra. Learn. Grow. Transform. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
            <span>•</span>
            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
