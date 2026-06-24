import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './Navbar.css'

export default function Navbar() {
  const { totalItems } = useCart()
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/products?q=${search}`)
      setSearch('')
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="container nav-inner">
          <Link to="/" className="nav-logo">
            <i className="fas fa-bolt"></i>
            <span>Electro<strong>Mart</strong></span>
          </Link>

          <form className="nav-search" onSubmit={handleSearch}>
            <select className="search-cat">
              <option>All</option>
              <option>Smartphones</option>
              <option>Laptops</option>
              <option>TVs</option>
              <option>Audio</option>
            </select>
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit"><i className="fas fa-search"></i></button>
          </form>

          <div className="nav-right">
            <Link to="/cart" className="cart-btn">
              <i className="fas fa-shopping-cart"></i>
              {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
              <span className="cart-label">Cart</span>
            </Link>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </div>

      <nav className={`navbar-bottom ${menuOpen ? 'open' : ''}`}>
        <div className="container nav-links">
          <Link to="/" onClick={() => setMenuOpen(false)}><i className="fas fa-home"></i> Home</Link>
          <Link to="/products" onClick={() => setMenuOpen(false)}><i className="fas fa-th-large"></i> Products</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}><i className="fas fa-info-circle"></i> About</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}><i className="fas fa-envelope"></i> Contact</Link>
          <span className="nav-deal"><i className="fas fa-fire"></i> Today's Deals</span>
          <span className="nav-deal"><i className="fas fa-truck"></i> Free Delivery over ₹999</span>
        </div>
      </nav>
    </header>
  )
}