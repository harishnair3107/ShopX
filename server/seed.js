const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const products = [
  // Electronics
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Perfect for music lovers and remote workers.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Electronics',
    stock: 50,
    rating: 4.8,
    reviews: 1243,
  },
  {
    name: 'Smart Watch Pro',
    description: 'Feature-packed smartwatch with health monitoring, GPS, AMOLED display, and 5-day battery. Water-resistant up to 50 meters.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    category: 'Electronics',
    stock: 35,
    rating: 4.6,
    reviews: 876,
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with tactile switches, anti-ghosting, and programmable macros. Built for competitive gaming and productivity.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    category: 'Electronics',
    stock: 40,
    rating: 4.7,
    reviews: 654,
  },
  {
    name: '7-in-1 USB-C Hub',
    description: 'Compact USB-C hub with 4K HDMI, 100W PD charging, 3x USB 3.0 ports, SD card reader, and Gigabit Ethernet. Compatible with all laptops.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=400&fit=crop',
    category: 'Electronics',
    stock: 80,
    rating: 4.5,
    reviews: 432,
  },
  // Fashion
  {
    name: 'Athletic Running Shoes',
    description: 'Lightweight, breathable running shoes with responsive foam cushioning and durable rubber outsole. Perfect for daily runs and gym workouts.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Fashion',
    stock: 60,
    rating: 4.6,
    reviews: 2341,
  },
  {
    name: 'Minimalist Leather Wallet',
    description: 'Slim bifold wallet crafted from genuine leather. Holds up to 8 cards with an RFID-blocking layer and a convenient bill compartment.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    category: 'Fashion',
    stock: 90,
    rating: 4.4,
    reviews: 987,
  },
  {
    name: 'Polarized Sunglasses',
    description: 'UV400 polarized sunglasses with lightweight titanium frame. Reduces glare and enhances color contrast. Comes with a hard case and cleaning cloth.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    category: 'Fashion',
    stock: 45,
    rating: 4.5,
    reviews: 678,
  },
  {
    name: 'Premium Denim Jacket',
    description: 'Classic denim jacket with a modern slim fit. Made from heavyweight 100% cotton denim with button-front closure and two chest pockets.',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
    category: 'Fashion',
    stock: 30,
    rating: 4.7,
    reviews: 543,
  },
  // Home & Kitchen
  {
    name: 'Programmable Coffee Maker',
    description: '12-cup programmable coffee maker with brew-strength control, auto-pause, and keep-warm plate. Wake up to freshly brewed coffee every morning.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    category: 'Home & Kitchen',
    stock: 55,
    rating: 4.5,
    reviews: 1567,
  },
  {
    name: 'LED Architect Desk Lamp',
    description: 'Modern LED desk lamp with 5 brightness levels, 4 color modes, USB charging port, and touch control. Eye-care technology reduces eye strain.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    category: 'Home & Kitchen',
    stock: 70,
    rating: 4.6,
    reviews: 892,
  },
  {
    name: 'HEPA Air Purifier',
    description: 'True HEPA air purifier for rooms up to 500 sq ft. Captures 99.97% of particles including dust, pollen, smoke, and pet dander. Ultra-quiet operation.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop',
    category: 'Home & Kitchen',
    stock: 25,
    rating: 4.8,
    reviews: 743,
  },
  {
    name: 'Ceramic Plant Pot Set',
    description: 'Set of 3 modern ceramic plant pots with drainage holes and bamboo saucers. Matte finish in neutral tones that complement any home decor.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop',
    category: 'Home & Kitchen',
    stock: 85,
    rating: 4.4,
    reviews: 456,
  },
];

async function seedDatabase() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert products
    const created = await Product.insertMany(products);
    console.log(`✅ Successfully seeded ${created.length} products!`);

    created.forEach((p) => console.log(`   • ${p.name} — $${p.price}`));

    await mongoose.disconnect();
    console.log('\n✅ Database seeded successfully! You can now start the server.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
}

seedDatabase();
