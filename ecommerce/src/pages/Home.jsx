import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    getProducts().then((res) => {
      // Show first 4 products as featured
      setFeatured(res.data.slice(0, 4));
    }).catch(() => {});
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-tag">
              ✨ New Season Collection
            </div>
            <h1>
              Shop the <span className="gradient-text">Future</span> of
              <br />Retail, Today.
            </h1>
            <p>
              Discover premium products across Electronics, Fashion, and Home & Kitchen.
              Unbeatable prices. Lightning-fast delivery.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
                Shop Now →
              </Link>
              <Link to="/register" className="btn-secondary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
                Create Account
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span>12+</span>
                <span>Products</span>
              </div>
              <div className="hero-stat">
                <span>3</span>
                <span>Categories</span>
              </div>
              <div className="hero-stat">
                <span>Free</span>
                <span>Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <div className="section-header">
              <h2>✨ Featured Products</h2>
              <p>Handpicked highlights from our collection</p>
            </div>
            <div className="products-grid">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <Link to="/products" className="btn-secondary" style={{ padding: '12px 32px' }}>
                View All Products →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Category Section */}
      <section style={{ padding: '60px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Find exactly what you're looking for</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {[
              { name: 'Electronics', emoji: '💻', desc: 'Gadgets & tech gear' },
              { name: 'Fashion', emoji: '👟', desc: 'Style & accessories' },
              { name: 'Home & Kitchen', emoji: '🏠', desc: 'Home essentials' },
            ].map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                style={{
                  background: 'var(--gradient-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px 24px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  transition: 'var(--transition)',
                  display: 'block',
                }}
                className="category-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-hover)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{cat.emoji}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{cat.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2024 ShopX — Built with ❤️ for great shopping experiences</p>
      </footer>
    </>
  );
}
