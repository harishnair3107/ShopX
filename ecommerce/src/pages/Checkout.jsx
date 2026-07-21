import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../api/api';
import { pushBeginCheckout } from '../utils/dataLayer';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    paymentMethod: 'Credit Card',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [purchaseComplete, setPurchaseComplete] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);


  // ── GA4: begin_checkout ───────────────────────────────────────────
  useEffect(() => {
    if (items.length > 0) {
      pushBeginCheckout(items, total);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // fire once on mount

  const shipping = total > 50 ? 0 : 9.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    if (items.length === 0) {
      navigate('/cart');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          price: i.price,
          image: i.image,
          quantity: i.quantity,
        })),
        totalAmount: grandTotal,
        shippingAddress: {
          fullName: form.fullName,
          address: form.address,
          city: form.city,
          state: form.state,
          zip: form.zip,
          phone: form.phone,
        },
        paymentMethod: form.paymentMethod,
      };

      const res = await createOrder(orderData);
      clearCart();
      setCompletedOrder(res.data.order);
      setPurchaseComplete(true);
      setTimeout(() => {
        navigate('/order-success', { state: { order: res.data.order } });
      }, 2200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add products before checking out.</p>
            <Link to="/products" className="btn-primary" style={{ padding: '12px 28px' }}>Browse Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* ── Purchase Complete Overlay ──────────────────────────────── */}
      {purchaseComplete && (
        <div className="purchase-overlay">
          <div className="purchase-overlay-card">
            <div className="purchase-check-ring">
              <svg className="purchase-check-svg" viewBox="0 0 52 52">
                <circle className="purchase-check-circle" cx="26" cy="26" r="25" fill="none" />
                <path className="purchase-check-path" fill="none" d="M14 27l8 8 16-16" />
              </svg>
            </div>
            <h2 className="purchase-title">Purchase Complete!</h2>
            <p className="purchase-subtitle">
              🎉 Thank you for your order. Redirecting…
            </p>
            <div className="purchase-confetti">
              {[...Array(8)].map((_, i) => (
                <span key={i} className={`confetti-dot confetti-dot-${i}`} />
              ))}
            </div>
          </div>
        </div>
      )}

    <div className="page-wrapper">
      <div className="container">
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '32px' }}>
          🔐 Checkout
        </h1>

        {!isLoggedIn && (
          <div className="error-msg" style={{ marginBottom: '24px' }}>
            ⚠️ You need to <Link to="/login" style={{ color: 'var(--accent-primary)' }}>sign in</Link> to place an order.
          </div>
        )}

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="checkout-layout">
            {/* Left: Form */}
            <div>
              {/* Shipping Info */}
              <div className="checkout-section">
                <h3>
                  <span className="section-number">1</span>
                  Shipping Information
                </h3>
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label className="form-label">Full Name</label>
                    <input id="checkout-name" type="text" name="fullName" className="form-input"
                      placeholder="John Doe" value={form.fullName} onChange={handleChange} required />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Street Address</label>
                    <input id="checkout-address" type="text" name="address" className="form-input"
                      placeholder="123 Main St, Apt 4B" value={form.address} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input id="checkout-city" type="text" name="city" className="form-input"
                      placeholder="New York" value={form.city} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input id="checkout-state" type="text" name="state" className="form-input"
                      placeholder="NY" value={form.state} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ZIP Code</label>
                    <input id="checkout-zip" type="text" name="zip" className="form-input"
                      placeholder="10001" value={form.zip} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input id="checkout-phone" type="tel" name="phone" className="form-input"
                      placeholder="+1 555 000 0000" value={form.phone} onChange={handleChange} />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="checkout-section">
                <h3>
                  <span className="section-number">2</span>
                  Payment Method
                </h3>
                {['Credit Card', 'Debit Card', 'PayPal', 'Cash on Delivery'].map((method) => (
                  <label key={method} className="payment-option" style={{ marginBottom: '10px' }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={form.paymentMethod === method}
                      onChange={handleChange}
                    />
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{method}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div className="order-summary-card">
                <h3>Order Summary</h3>

                <div className="checkout-items">
                  {items.map((item) => (
                    <div key={item.productId} className="checkout-item">
                      <img src={item.image} alt={item.name}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/56x56/1a1a2e/6c63ff?text=P'; }}
                      />
                      <div className="checkout-item-info">
                        <p className="checkout-item-name">{item.name}</p>
                        <p className="checkout-item-qty">Qty: {item.quantity}</p>
                      </div>
                      <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '16px', paddingTop: '16px' }}>
                  <div className="summary-row">
                    <span>Subtotal</span>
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
                </div>

                <button
                  type="submit"
                  className="btn-primary btn-full"
                  style={{ marginTop: '20px', padding: '15px' }}
                  disabled={loading || !isLoggedIn}
                >
                  {loading ? '⏳ Placing Order...' : `🔒 Place Order — $${grandTotal.toFixed(2)}`}
                </button>

                {!isLoggedIn && (
                  <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '10px' }}>
                    Please <Link to="/login" style={{ color: 'var(--accent-primary)' }}>sign in</Link> to place your order
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
    </>
  );
}
