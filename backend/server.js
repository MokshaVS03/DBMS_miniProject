const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// SQLite Database connection
const db = new sqlite3.Database('./cafeteria.db', (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

// Creating tables if they don't exist
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );
  `);
  
  db.run(`
    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      category TEXT NOT NULL
    );
  `);
  
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      total_price REAL NOT NULL,
      order_date TEXT NOT NULL,
      status TEXT DEFAULT 'Pending',
      FOREIGN KEY(user_id) REFERENCES users(id)
    );
  `);
});

// Endpoints
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  
  db.run(query, [name, email, password], function (err) {
    if (err) {
      return res.status(400).json({ message: 'Error registering user', error: err.message });
    }
    res.status(200).json({ message: 'User registered successfully!', userId: this.lastID });
  });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
  
  db.get(query, [email, password], (err, user) => {
    if (err) {
      return res.status(400).json({ message: 'Error logging in', error: err.message });
    }
    if (user) {
      res.status(200).json({ message: 'Login successful', userId: user.id });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});

app.get('/menu', (req, res) => {
  const query = 'SELECT * FROM menu_items';
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(400).json({ message: 'Error fetching menu', error: err.message });
    }
    res.status(200).json(rows);
  });
});

app.post('/order', (req, res) => {
  const { userId, totalPrice, orderDate } = req.body;
  const query = 'INSERT INTO orders (user_id, total_price, order_date) VALUES (?, ?, ?)';
  
  db.run(query, [userId, totalPrice, orderDate], function (err) {
    if (err) {
      return res.status(400).json({ message: 'Error placing order', error: err.message });
    }
    res.status(200).json({ message: 'Order placed successfully', orderId: this.lastID });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

