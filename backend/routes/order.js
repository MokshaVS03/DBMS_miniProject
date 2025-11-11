const express = require('express');
const Order = require('../models/order');

const router = express.Router();

router.post('/', (req, res) => {
  const { userId, totalPrice, orderDate } = req.body;

  Order.create(userId, totalPrice, orderDate, (err) => {
    if (err) return res.status(500).json({ message: 'Error placing order' });
    res.json({ message: 'Order placed successfully' });
  });
});

module.exports = router;
