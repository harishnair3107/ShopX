import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { pushPurchase } from '../utils/dataLayer';

export default function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  // ── GA4: purchase ───────────────────────────────────────────────────────
  // GTM: TR - Purchase → GA4 - Purchase tag + Set Purchase Cookie tag
  useEffect(() => {
    if (order) {
      pushPurchase(order);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // fire once on mount

  if (!order) {
    return (
      <div className="success-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Order Placed!</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>
            Your order has been placed successfully.
          </p>
          <div className="success-actions">
            <Link to="/products" className="btn-primary" style={{ padding: '12px 28px' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>🎉 Order Confirmed!</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Thank you for your purchase. We're processing your order now!
        </p>

        <div className="order-id">
          {order.orderId}
        </div>

        <div className="success-details">
          <div className="success-detail-row">
            <span>Order Status</span>
            <span style={{ color: 'var(--accent-teal)', fontWeight: 600, textTransform: 'capitalize' }}>
              ✅ {order.status}
            </span>
          </div>
          <div className="success-detail-row">
            <span>Items Ordered</span>
            <span style={{ fontWeight: 600 }}>
              {order.items?.reduce((acc, i) => acc + i.quantity, 0)} item(s)
            </span>
          </div>
          <div className="success-detail-row">
            <span>Payment Method</span>
            <span style={{ fontWeight: 600 }}>{order.paymentMethod}</span>
          </div>
          <div className="success-detail-row">
            <span>Delivery To</span>
            <span style={{ fontWeight: 600 }}>
              {order.shippingAddress?.city}, {order.shippingAddress?.state}
            </span>
          </div>
          <div className="success-detail-row">
            <span>Total Paid</span>
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-primary)' }}>
              ${order.totalAmount?.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Order Items */}
        <div style={{ textAlign: 'left', marginBottom: '8px' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Items in your order
          </p>
          {order.items?.map((item, idx) => (
            <div key={idx} style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              marginBottom: '10px',
              padding: '10px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
            }}>
              <img
                src={item.image}
                alt={item.name}
                style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/44x44/1a1a2e/6c63ff?text=P'; }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.name}
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
              </div>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '16px 0 4px' }}>
          📧 A confirmation will be sent to your email.
        </p>

        <div className="success-actions">
          <Link to="/products" className="btn-primary" style={{ padding: '12px 24px' }}>
            Continue Shopping
          </Link>
          <Link to="/" className="btn-secondary" style={{ padding: '12px 24px' }}>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
