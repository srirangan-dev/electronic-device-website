import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === parseInt(id))
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  if (!product) return (
    <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
      <h2>Product not found</h2>
      <Link to="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: 16 }}>Back to Products</Link>
    </div>
  )

  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="detail-page">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <Link to={`/products?cat=${product.category}`}>{product.category}</Link> / <span>{product.name}</span>
        </div>

        <div className="detail-main">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
            {product.badge && <span className="detail-badge">{product.badge}</span>}
          </div>

          <div className="detail-info">
            <p className="detail-brand">{product.brand}</p>
            <h1>{product.name}</h1>

            <div className="detail-rating">
              <span className="stars">
                {[1,2,3,4,5].map(i => (
                  <i key={i} className={`fas fa-star ${i <= Math.floor(product.rating) ? 'filled' : 'empty'}`}></i>
                ))}
              </span>
              <span className="rating-val">{product.rating}</span>
              <span className="rating-reviews">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <div className="detail-price">
              <span className="dp-current">₹{product.price.toLocaleString()}</span>
              <span className="dp-original">₹{product.originalPrice.toLocaleString()}</span>
              <span className="dp-discount">{discount}% off</span>
            </div>

            <p className="detail-desc">{product.description}</p>

            <div className="detail-features">
              <h3>Key Features</h3>
              <ul>
                {product.features.map((f, i) => (
                  <li key={i}><i className="fas fa-check-circle"></i> {f}</li>
                ))}
              </ul>
            </div>

            <div className="detail-delivery">
              <div><i className="fas fa-truck"></i> <span>Free Delivery</span></div>
              <div><i className="fas fa-undo"></i> <span>10-Day Return</span></div>
              <div><i className="fas fa-shield-alt"></i> <span>1 Year Warranty</span></div>
            </div>

            <div className="detail-actions">
              <button
                className={`btn-primary ${added ? 'added' : ''}`}
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <i className={`fas ${added ? 'fa-check' : 'fa-cart-plus'}`}></i>
                {!product.inStock ? 'Out of Stock' : added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              <Link to="/cart" className="btn-secondary">
                <i className="fas fa-shopping-bag"></i> Buy Now
              </Link>
            </div>

            {!product.inStock && <p className="out-of-stock-msg"><i className="fas fa-exclamation-circle"></i> Currently out of stock</p>}
          </div>
        </div>

        {related.length > 0 && (
          <section className="related-section">
            <h2 className="section-title">Related Products</h2>
            <div className="related-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}