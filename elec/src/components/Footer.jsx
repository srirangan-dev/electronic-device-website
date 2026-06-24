import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <i className="fas fa-bolt"></i>
              <span>Electro<strong>Mart</strong></span>
            </div>
            <p>India's most trusted electronics marketplace. Genuine products, best prices, fast delivery.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <Link to="/products?cat=Smartphones">Smartphones</Link>
            <Link to="/products?cat=Laptops">Laptops</Link>
            <Link to="/products?cat=TVs">Smart TVs</Link>
            <Link to="/products?cat=Audio">Audio</Link>
            <Link to="/products?cat=Appliances">Appliances</Link>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <p><i className="fas fa-map-marker-alt"></i> 42, Tech Park, Bangalore, India</p>
            <p><i className="fas fa-phone"></i> 1800-123-4567 (Toll Free)</p>
            <p><i className="fas fa-envelope"></i> support@electromart.in</p>
            <p><i className="fas fa-clock"></i> Mon-Sat, 9AM - 6PM</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 ElectroMart. All rights reserved.</p>
          <div className="payment-icons">
            <span><i className="fab fa-cc-visa"></i></span>
            <span><i className="fab fa-cc-mastercard"></i></span>
            <span><i className="fab fa-cc-paypal"></i></span>
            <span><i className="fab fa-google-pay"></i></span>
          </div>
        </div>
      </div>
    </footer>
  )
}