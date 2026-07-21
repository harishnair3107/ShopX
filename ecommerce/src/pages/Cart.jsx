import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { pushRemoveFromCart } from '../utils/dataLayer';

export default function Cart() {
  const { items, removeItem, updateQuantity, total, itemCount, clearCart } = useCart();
  const navigate = useNavigate();

  // ── GA4: remove_from_cart ──────────────────────────────────────────────
  const handleRemove = (item) => {
    pushRemoveFromCart(item);
    removeItem(item.productId);
  };

  const shipping = total > 50 ? 0 : 9.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some amazing products to get started!</p>
            <Link to="/products" className="btn-primary" style={{ padding: '12px 28px' }}>
              Browse Products →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
            🛒 Your Cart <span style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 400 }}>({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
          </h1>
          <button className="btn-danger" onClick={clearCart}>
            🗑 Clear All
          </button>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-list">
            {items.map((item) => (
              <div key={item.productId} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/90x90/1a1a2e/6c63ff?text=P'; }}
                />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-category">{item.category}</p>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                    <button
                      className="btn-danger"
                      onClick={() => handleRemove(item)}
                      style={{ marginLeft: '8px', padding: '4px 12px', fontSize: '0.75rem' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cart-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary-card">
            <h3>Order Summary</h3>

            {shipping === 0 && (
              <div className="free-shipping">
                ✅ You qualify for free shipping!
              </div>
            )}

            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? <span style={{ color: 'var(--accent-teal)' }}>FREE</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            <button
              className="btn-primary btn-full"
              style={{ marginTop: '20px', padding: '14px' }}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout →
            </button>

            <Link
              to="/products"
              className="btn-secondary btn-full"
              style={{ marginTop: '12px', padding: '12px', justifyContent: 'center' }}
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
