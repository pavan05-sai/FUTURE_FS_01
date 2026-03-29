import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email'
    if (!form.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSubmitted(true)
    }
  }

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' })
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have a question or want to work together? Let's connect!</p>

        <div className="contact-grid reveal">
          {/* Info */}
          <div className="contact-info">
            <h3>
              Let's build something <span>amazing together</span>
            </h3>
            <p>
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision. Feel free to reach out!
            </p>

            <div className="contact-links">
              <a
                href="mailto:pavansai050307@gmail.com"
                className="contact-link-item"
              >
                <div className="contact-link-icon">📧</div>
                <div className="contact-link-text">
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">pavansai050307@gmail.com</span>
                </div>
              </a>
              <a
                href="https://github.com/pavan05-sai"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-icon">🐙</div>
                <div className="contact-link-text">
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">github.com/pavan05-sai</span>
                </div>
              </a>
              <a
                href="https://linkedin.com/in/rekapallipavansai"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-icon">💼</div>
                <div className="contact-link-text">
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">rekapallipavansai</span>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-card glass-card">
            {submitted ? (
              <div className="form-success">
                <div className="form-success-icon">🎉</div>
                <h4>Message Sent!</h4>
                <p>Thank you for reaching out. I'll get back to you soon!</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    type="email"
                    placeholder="your.email@example.com"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    className={`form-textarea ${errors.message ? 'error' : ''}`}
                    placeholder="Tell me about your project or idea..."
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn-primary form-submit">
                  🚀 Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
