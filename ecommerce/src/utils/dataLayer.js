/**
 * Google Tag Manager dataLayer utility
 * GTM Container: GTM-NWGKMNKK  |  GA4 ID: G-R7K45X8V6V
 *
 * Events wired to GTM triggers:
 *  - view_item        → TR - View Items       → GA4 - View Item tag
 *  - add_to_cart      → TR - Add to Cart      → GA4 - Add To Cart tag
 *  - remove_from_cart → TR - Remove From Cart → GA4 - Remove From Cart tag
 *  - begin_checkout   → TR - Begin Checkout   → GA4 - Begin Checkout tag
 *  - purchase         → TR - Purchase         → GA4 - Purchase tag + Set Purchase Cookie
 */

// Safely push to dataLayer (works even if GTM hasn't loaded yet)
function pushToDataLayer(eventData) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventData);
}

/**
 * Maps a product object to a GA4 item object
 */
function toGA4Item(product, quantity = 1) {
  return {
    item_id: product._id || product.productId,
    item_name: product.name,
    item_category: product.category,
    price: Number(product.price),
    quantity: Number(quantity),
  };
}

// ── view_item ──────────────────────────────────────────────────────────────
// Fire when a product card becomes visible in the viewport
export function pushViewItem(product) {
  pushToDataLayer({ ecommerce: null }); // clear previous ecommerce object
  pushToDataLayer({
    event: 'view_item',
    ecommerce: {
      currency: 'USD',
      value: Number(product.price),
      items: [toGA4Item(product)],
    },
  });
}

// ── add_to_cart ────────────────────────────────────────────────────────────
// Fire when user clicks "Add to Cart"
export function pushAddToCart(product, quantity = 1) {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'add_to_cart',
    ecommerce: {
      currency: 'USD',
      value: Number(product.price) * quantity,
      items: [toGA4Item(product, quantity)],
    },
  });

  // Track for abandoned cart (10 mins from now)
  localStorage.setItem('cart_abandon_time', Date.now() + 10 * 60 * 1000);
}

// ── remove_from_cart ───────────────────────────────────────────────────────
// Fire when user removes an item from the cart
export function pushRemoveFromCart(cartItem) {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'remove_from_cart',
    ecommerce: {
      currency: 'USD',
      value: Number(cartItem.price) * cartItem.quantity,
      items: [
        {
          item_id: cartItem.productId,
          item_name: cartItem.name,
          item_category: cartItem.category,
          price: Number(cartItem.price),
          quantity: Number(cartItem.quantity),
        },
      ],
    },
  });
}

// ── begin_checkout ─────────────────────────────────────────────────────────
// Fire when user lands on the checkout page with items in cart
export function pushBeginCheckout(cartItems, total) {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'begin_checkout',
    ecommerce: {
      currency: 'USD',
      value: Number(total),
      items: cartItems.map((item) =>
        toGA4Item(
          { _id: item.productId, name: item.name, category: item.category, price: item.price },
          item.quantity
        )
      ),
    },
  });
}

// ── purchase ───────────────────────────────────────────────────────────────
// Fire when the order is confirmed (order-success page)
// GTM also sets the purchase_done cookie via "Set Purchase Cookie" tag
export function pushPurchase(order) {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'purchase',
    ecommerce: {
      currency: 'USD',
      value: Number(order.totalAmount),
      transaction_id: order.orderId || order._id,
      items: (order.items || []).map((item) =>
        toGA4Item(
          { _id: item.productId, name: item.name, category: item.category, price: item.price },
          item.quantity
        )
      ),
    },
  });

  // Clear abandoned cart tracking
  localStorage.removeItem('cart_abandon_time');
}

// ── abandoned_cart ─────────────────────────────────────────────────────────
// Check every minute for abandoned carts
function checkAbandonedCart() {
  const abandonTime = localStorage.getItem('cart_abandon_time');
  if (abandonTime && Date.now() >= parseInt(abandonTime, 10)) {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const cartItems = JSON.parse(storedCart);
        if (cartItems.length > 0) {
          const totalValue = cartItems.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
          
          pushToDataLayer({ ecommerce: null });
          pushToDataLayer({
            event: 'abandoned_cart',
            ecommerce: {
              currency: 'USD',
              value: totalValue,
              items: cartItems.map(i => toGA4Item({
                _id: i.productId,
                name: i.name,
                category: i.category,
                price: i.price
              }, i.quantity))
            }
          });
        }
      } catch (e) {
        console.error('Failed to parse cart for abandoned cart tracking', e);
      }
    }
    // Clear tracking to avoid duplicate events
    localStorage.removeItem('cart_abandon_time');
  }
}

// Run check on load and every 1 minute
checkAbandonedCart();
setInterval(checkAbandonedCart, 60 * 1000);
