const express = require('express');
const db = require('../models/database');
const router = express.Router();

// Get all menu items
router.get('/', (req, res) => {
  db.all('SELECT * FROM menu', [], (err, rows) => {
    if (err) {
      res.status(500).json({ message: 'Failed to fetch menu items' });
    } else {
      res.json(rows);
    }
  });
});

// Add a new menu item
router.post('/', (req, res) => {
  const { name, price, category } = req.body;
  const sql = 'INSERT INTO menu (name, price, category) VALUES (?, ?, ?)';
  const params = [name, price, category];

  db.run(sql, params, function (err) {
    if (err) {
      res.status(500).json({ message: 'Failed to add menu item' });
    } else {
      res.status(201).json({ id: this.lastID, name, price, category });
    }
  });
});

module.exports = router;
