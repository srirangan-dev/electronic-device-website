import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Cart.css'

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, totalPrice } = useCart()

  if (cartItems.length === 0) return (
    <div className="cart-empty">
      <i className="fas fa-shopping-cart"></i>
      <h2>Your cart is empty</h2>
      <p>Looks like you haven't added anything yet.</p>
      <Link to="/products" className="btn-primary">Continue Shopping</Link>
    </div>
  )

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart <span>({cartItems.length} items)</span></h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <p className="cart-item-brand">{item.brand}</p>
                  <Link to={`/products/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
                  <div className="cart-item-actions">
                    <div className="qty-control">
                      <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      <i className="fas fa-trash"></i> Remove
                    </button>
                  </div>
                </div>
                <div className="cart-item-total">
                  ₹{(item.price * item.qty).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
            <div className="summary-row"><span>Delivery</span><span className="free">FREE</span></div>
            <div className="summary-row discount"><span>Discount</span><span>− ₹{Math.round(totalPrice * 0.05).toLocaleString()}</span></div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{Math.round(totalPrice * 0.95).toLocaleString()}</span>
            </div>
            <p className="summary-saving">You save ₹{Math.round(totalPrice * 0.05).toLocaleString()} on this order!</p>
            <button className="btn-primary checkout-btn">
              <i className="fas fa-lock"></i> Proceed to Checkout
            </button>
            <Link to="/products" className="continue-link">
              <i className="fas fa-arrow-left"></i> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}