import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

function Stars({ rating }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => (
        <i key={i} className={`fas fa-star ${i <= Math.floor(rating) ? 'filled' : i - 0.5 <= rating ? 'half' : 'empty'}`}></i>
      ))}
    </span>
  )
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  return (
    <div className="product-card">
      {product.badge && <span className="card-badge">{product.badge}</span>}
      {!product.inStock && <span className="card-badge out">Out of Stock</span>}

      <Link to={`/products/${product.id}`} className="card-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>

      <div className="card-body">
        <p className="card-brand">{product.brand}</p>
        <Link to={`/products/${product.id}`} className="card-name">{product.name}</Link>

        <div className="card-rating">
          <Stars rating={product.rating} />
          <span className="rating-num">{product.rating}</span>
          <span className="review-count">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="card-price">
          <span className="price-current">₹{product.price.toLocaleString()}</span>
          <span className="price-original">₹{product.originalPrice.toLocaleString()}</span>
          <span className="price-discount">{discount}% off</span>
        </div>

        <p className="card-delivery"><i className="fas fa-truck"></i> Free delivery</p>

        <button
          className="card-add-btn"
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
        >
          <i className="fas fa-cart-plus"></i>
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  )
}