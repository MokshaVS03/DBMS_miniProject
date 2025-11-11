const db = require('../config/db');

const Order = {
  create: (userId, totalPrice, orderDate, callback) => {
    db.run(
      'INSERT INTO orders (user_id, total_price, order_date, status) VALUES (?, ?, ?, ?)',
      [userId, totalPrice, orderDate, 'Pending'],
      callback
    );
  },
};

module.exports = Order;
