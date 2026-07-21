import { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { pushViewItem, pushAddToCart } from '../utils/dataLayer';

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '★'.repeat(full);
  if (half) stars += '½';
  return stars || '★';
}

export default function ProductCard({ product }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);
  const cardRef = useRef(null);
  const viewFired = useRef(false);

  const isInCart = items.some((i) => i.productId === product._id);

  // ── GA4: view_item ─────────────────────────────────────────────────────
  // Fire once when the product card scrolls into view
  useEffect(() => {
    if (!product?._id || viewFired.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !viewFired.current) {
          viewFired.current = true;
          pushViewItem(product);
          observer.disconnect();
        }
      },
      { threshold: 0.5 } // card must be 50% visible
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [product]);

  // ── GA4: add_to_cart ───────────────────────────────────────────────────
  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    pushAddToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card" ref={cardRef}>
      <div className="product-card-img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card-img"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/400x220/1a1a2e/6c63ff?text=${encodeURIComponent(product.name)}`;
          }}
        />
        <span className="product-category-badge">{product.category}</span>
      </div>

      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>

        <div className="product-card-rating">
          <span className="stars">{renderStars(product.rating)}</span>
          <span className="rating-count">
            {product.rating?.toFixed(1)} ({product.reviews?.toLocaleString()})
          </span>
        </div>

        <div className="product-card-footer">
          <span className="product-price">${product.price?.toFixed(2)}</span>
          <button
            className={`add-to-cart-btn ${added || isInCart ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓ Added!' : isInCart ? '✓ In Cart' : '+ Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
