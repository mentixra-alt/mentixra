import '../styles/Contact.css'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="section-header">
          <h2>Get in Touch</h2>
          <p>Have questions? We're here to help!</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <div className="icon">📞</div>
              <h3>Call Us</h3>
              <a href="tel:9361731463" className="contact-link">
                9361731463
              </a>
              <p>Mon - Sat, 9 AM - 6 PM IST</p>
            </div>

            <div className="contact-card">
              <div className="icon">✉️</div>
              <h3>Email Us</h3>
              <a href="mailto:mentixra@gmail.com" className="contact-link">
                mentixra@gmail.com
              </a>
              <p>We'll respond within 24 hours</p>
            </div>

            <div className="contact-card">
              <div className="icon">🌐</div>
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#" className="social-icon">f</a>
                <a href="#" className="social-icon">𝕏</a>
                <a href="#" className="social-icon">in</a>
              </div>
              <p>Stay updated on new courses</p>
            </div>
          </div>

          <div className="contact-highlight">
            <div className="highlight-card">
              <h3>Why Choose Mentixra?</h3>
              <ul>
                <li>✓ Expert instructors with industry experience</li>
                <li>✓ Industry-relevant curriculum</li>
                <li>✓ 24/7 online access to course materials</li>
                <li>✓ Live doubt clearing sessions</li>
                <li>✓ Job placement assistance</li>
                <li>✓ Certificate upon completion</li>
                <li>✓ Lifetime access to course updates</li>
                <li>✓ Money-back guarantee if not satisfied</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h2>Start Your Learning Journey Today!</h2>
          <p>Transform your career with Mentixra courses</p>
          <a href="tel:9361731463" className="cta-button-large">
            Call Now - 9361731463
          </a>
        </div>
      </div>
    </section>
  )
}
