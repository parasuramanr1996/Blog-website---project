const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ==============================
// Register User 
// ==============================
const register = (req, res) => {
 
  const { name, email, password } = req.body;

  
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

 
  const image = req.file
    ? `http://localhost:5000/uploads/${req.file.filename}`
    : ''; 
  const hashedPassword = bcrypt.hashSync(password, 10);

 
  db.query(
    'INSERT INTO users (name, email, password, image) VALUES (?, ?, ?, ?)', 
    [name, email, hashedPassword, image], 
    (err, result) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ message: 'User already exists' });
        }
        console.error('Register SQL Error:', err); // எர்ரர் என்னவென்று பார்க்க லாக் செய்கிறோம்
        return res.status(500).json({ message: 'Server error' });
      }
      res.status(201).json({ message: 'User registered successfully' });
    }
  );
};

// ==============================
// Login User
// ==============================
const login = (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (results.length === 0) return res.status(400).json({ message: 'Invalid credentials' });

    const user = results[0];
    const validPassword = bcrypt.compareSync(password, user.password);

    if (!validPassword) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '24h' });

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, image: user.image }
    });
  });
};

module.exports = { register, login };