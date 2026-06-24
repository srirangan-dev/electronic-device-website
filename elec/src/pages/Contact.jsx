import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <h1>Contact <span>Us</span></h1>
          <p>We're here to help. Reach out to our team anytime.</p>
        </div>
      </div>

      <div className="container contact-main">

        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Have a question, complaint, or just want to say hi? Our team responds within 24 hours.</p>

          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon"><i className="fas fa-phone-alt"></i></div>
              <div>
                <h4>Call Us</h4>
                <p>1800-123-4567 (Toll Free)</p>
                <p>Mon-Sat, 9AM – 6PM</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><i className="fas fa-envelope"></i></div>
              <div>
                <h4>Email Us</h4>
                <p>support@electromart.in</p>
                <p>Response within 24 hours</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><i className="fas fa-map-marker-alt"></i></div>
              <div>
                <h4>Visit Us</h4>
                <p>42, Tech Park, Whitefield</p>
                <p>Bangalore, Karnataka 560066</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><i className="fas fa-comments"></i></div>
              <div>
                <h4>Live Chat</h4>
                <p>Chat with our support team</p>
                <p>Available 24/7</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          <h2>Send a Message</h2>

          {submitted && (
            <div className="success-msg">
              <i className="fas fa-check-circle"></i>
              Message sent! We'll get back to you within 24 hours.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
              </div>
              <div className="form-group">
                <label>Subject *</label>
                <select name="subject" value={form.subject} onChange={handleChange} required>
                  <option value="">Select a topic</option>
                  <option>Order Issue</option>
                  <option>Product Query</option>
                  <option>Return & Refund</option>
                  <option>Technical Support</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows="5" placeholder="Describe your issue or query..." required></textarea>
            </div>
            <button type="submit" className="btn-primary submit-btn">
              <i className="fas fa-paper-plane"></i> Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}