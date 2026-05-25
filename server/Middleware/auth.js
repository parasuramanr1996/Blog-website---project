const jwt = require('jsonwebtoken');
const db = require('../Config/db'); 

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access Denied. No token provided.' });
  }

  try {
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
    
   
    const [rows] = await db.promise().query('SELECT id, name, email FROM users WHERE id = ?', [decoded.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    req.user = rows[0]; 
    next(); 
  } catch (err) {
    console.error("Auth Middleware Error:", err);
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

module.exports = authenticateToken;