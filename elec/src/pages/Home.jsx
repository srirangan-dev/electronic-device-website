import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import './Home.css'

const categories = [
  { name: 'Smartphones', icon: 'fa-mobile-alt', color: '#ff6600' },
  { name: 'Laptops', icon: 'fa-laptop', color: '#0066cc' },
  { name: 'TVs', icon: 'fa-tv', color: '#9933cc' },
  { name: 'Audio', icon: 'fa-headphones', color: '#00aa55' },
  { name: 'Cameras', icon: 'fa-camera', color: '#cc3300' },
  { name: 'Tablets', icon: 'fa-tablet-alt', color: '#ff9900' },
  { name: 'Appliances', icon: 'fa-plug', color: '#0099aa' },
]

export default function Home() {
  const featured = products.slice(0, 4)
  const bestsellers = products.filter(p => p.badge === 'Best Seller')
  const deals = products.filter(p => p.badge === 'Deal')

  return (
    <div className="home-page">

      {/* HERO BANNER */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow"><i className="fas fa-fire"></i> Limited Time Offer</p>
          <h1>Big Billion<br /><span>Electronics Sale</span></h1>
          <p className="hero-sub">Up to 70% off on top brands. Free delivery on orders above ₹999.</p>
          <div className="hero-btns">
            <Link to="/products" className="btn-primary">Shop Now <i className="fas fa-arrow-right"></i></Link>
            <Link to="/products?cat=Smartphones" className="btn-secondary">View Deals</Link>
          </div>
          <div className="hero-stats">
            <div><strong>50K+</strong><span>Products</span></div>
            <div><strong>200+</strong><span>Brands</span></div>
            <div><strong>2M+</strong><span>Customers</span></div>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&q=80" alt="Electronics" />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.name} to={`/products?cat=${cat.name}`} className="cat-card">
                <div className="cat-icon" style={{ background: cat.color + '18', color: cat.color }}>
                  <i className={`fas ${cat.icon}`}></i>
                </div>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEALS BANNER */}
      <section className="deals-banner">
        <div className="container deals-grid">
          <div className="deal-card orange">
            <p>Up to 40% off</p>
            <h3>Smartphones</h3>
            <Link to="/products?cat=Smartphones">Shop Now <i className="fas fa-arrow-right"></i></Link>
          </div>
          <div className="deal-card blue">
            <p>Up to 30% off</p>
            <h3>Laptops & PCs</h3>
            <Link to="/products?cat=Laptops">Shop Now <i className="fas fa-arrow-right"></i></Link>
          </div>
          <div className="deal-card purple">
            <p>Up to 50% off</p>
            <h3>Audio Devices</h3>
            <Link to="/products?cat=Audio">Shop Now <i className="fas fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/products" className="see-all">See All <i className="fas fa-chevron-right"></i></Link>
          </div>
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🔥 Best Sellers</h2>
            <Link to="/products" className="see-all">See All <i className="fas fa-chevron-right"></i></Link>
          </div>
          <div className="products-grid">
            {bestsellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* TOP DEALS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🏷️ Top Deals</h2>
            <Link to="/products" className="see-all">See All <i className="fas fa-chevron-right"></i></Link>
          </div>
          <div className="products-grid">
            {deals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="trust-section">
        <div className="container trust-grid">
          <div className="trust-item">
            <i className="fas fa-shield-alt"></i>
            <div>
              <h4>100% Genuine Products</h4>
              <p>All products are verified authentic</p>
            </div>
          </div>
          <div className="trust-item">
            <i className="fas fa-truck"></i>
            <div>
              <h4>Free Fast Delivery</h4>
              <p>Free delivery on orders above ₹999</p>
            </div>
          </div>
          <div className="trust-item">
            <i className="fas fa-undo"></i>
            <div>
              <h4>Easy Returns</h4>
              <p>10-day hassle-free return policy</p>
            </div>
          </div>
          <div className="trust-item">
            <i className="fas fa-headset"></i>
            <div>
              <h4>24/7 Support</h4>
              <p>Expert help whenever you need it</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}