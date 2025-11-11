const express = require('express');
const db = require('../models/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();

const JWT_SECRET = 'your_jwt_secret_key';

// Register a new user
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      res.status(500).json({ message: 'Failed to hash password' });
    } else {
      const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
      const params = [name, email, hashedPassword];
      db.run(sql, params, function (err) {
        if (err) {
          res.status(500).json({ message: 'Failed to register user' });
        } else {
          res.status(201).json({ id: this.lastID, name, email });
        }
      });
    }
  });
});

// Login a user
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ?';

  db.get(sql, [email], (err, user) => {
    if (err) {
      res.status(500).json({ message: 'Failed to login' });
    } else if (user) {
      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (isMatch) {
          const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });
          res.json({ token });
        } else {
          res.status(401).json({ message: 'Invalid credentials' });
        }
      });
    } else {
      res.status(401).json({ message: 'User not found' });
    }
  });
});

module.exports = router;
