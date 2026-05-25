const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const authenticateToken = require('../Middleware/auth');
const { updateProfileImage } = require('../Controllers/userController');

// Multer Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Update profile image route
router.put(
  '/update-image',
  authenticateToken,
  upload.single('image'),
  updateProfileImage
);

module.exports = router;