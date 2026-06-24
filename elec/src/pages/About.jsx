import { Link } from 'react-router-dom'
import './About.css'

const team = [
  { name: 'Arjun Mehta', role: 'CEO & Founder', avatar: 'AM' },
  { name: 'Priya Sharma', role: 'Head of Operations', avatar: 'PS' },
  { name: 'Rohan Verma', role: 'CTO', avatar: 'RV' },
  { name: 'Sneha Patel', role: 'Head of Marketing', avatar: 'SP' },
]

export default function About() {
  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="container">
          <h1>About <span>ElectroMart</span></h1>
          <p>India's most trusted destination for genuine electronics. We bring you the best products at unbeatable prices with exceptional service.</p>
        </div>
      </section>

      {/* STORY */}
      <section className="about-story">
        <div className="container story-grid">
          <div className="story-img">
            <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80" alt="Our Story"/>
          </div>
          <div className="story-content">
            <p className="eyebrow">Our Story</p>
            <h2>From a small shop to India's leading electronics marketplace</h2>
            <p>Founded in 2018 in Bangalore, ElectroMart started as a small retail store with a dream — to make premium electronics accessible to every Indian. Today, we serve over 2 million customers across 500+ cities.</p>
            <p>We partner directly with manufacturers and authorized distributors to ensure 100% genuine products at the best prices. Every product on ElectroMart is tested and verified before it reaches you.</p>
            <Link to="/products" className="btn-primary">Explore Products</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="container stats-grid">
          <div className="stat-box"><strong>2M+</strong><span>Happy Customers</span></div>
          <div className="stat-box"><strong>50K+</strong><span>Products Listed</span></div>
          <div className="stat-box"><strong>200+</strong><span>Brand Partners</span></div>
          <div className="stat-box"><strong>500+</strong><span>Cities Served</span></div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>Why Choose Us</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon"><i className="fas fa-shield-alt"></i></div>
              <h3>100% Genuine</h3>
              <p>Every product is sourced directly from brands or authorized distributors. No fakes, ever.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><i className="fas fa-tags"></i></div>
              <h3>Best Prices</h3>
              <p>We negotiate directly with brands to bring you the lowest prices in India, guaranteed.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><i className="fas fa-truck"></i></div>
              <h3>Fast Delivery</h3>
              <p>Same-day delivery in major cities. Free delivery on all orders above ₹999.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><i className="fas fa-headset"></i></div>
              <h3>Expert Support</h3>
              <p>Our tech experts are available 24/7 to help you choose the right product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="about-team">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>Meet the Team</h2>
          <div className="team-grid">
            {team.map(member => (
              <div className="team-card" key={member.name}>
                <div className="team-avatar">{member.avatar}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <div className="team-social">
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}