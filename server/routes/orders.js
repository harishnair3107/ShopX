const express = require('express');
const mongoose = require('mongoose');
const Order = require('../models/Order');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/orders
// @desc    Place a new order (auth required)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order.' });
    }

    if (!shippingAddress) {
      return res.status(400).json({ message: 'Shipping address is required.' });
    }

    // Cast productId strings to ObjectId to prevent Mongoose validation errors
    const castItems = items.map((item) => ({
      ...item,
      productId: new mongoose.Types.ObjectId(item.productId),
    }));

    const order = await Order.create({
      userId: new mongoose.Types.ObjectId(req.user.id),
      items: castItems,
      totalAmount,
      shippingAddress,
      paymentMethod: paymentMethod || 'Credit Card',
    });

    res.status(201).json({
      message: 'Order placed successfully!',
      order,
    });
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ message: 'Server error. Could not place order.' });
  }
});

// @route   GET /api/orders/my
// @desc    Get current user's orders (auth required)
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order by ID (auth required)
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    res.json(order);
  } catch (err) {
    console.error('Get order error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
