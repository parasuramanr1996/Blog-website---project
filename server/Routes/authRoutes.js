const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');


router.post('/register', (req, res, next) => {
  const upload = req.app.get('upload');
  upload.single('image')(req, res, next);
}, register);

router.post('/login', login);

module.exports = router;