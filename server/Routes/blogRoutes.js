const express = require('express');

const router = express.Router();

const path = require('path');

const multer = require('multer');

const {

  getAllBlogs,
  getBlogById,
  createBlog,
  getMyBlogs,
  updateBlog,
  deleteBlog

} = require('../controllers/blogController');

const authenticateToken = require('../middleware/auth');


// ==============================
// Multer Storage
// ==============================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, 'uploads/');

  },

  filename: (req, file, cb) => {

    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );

  }

});


// ==============================
// File Filter
// ==============================

const fileFilter = (req, file, cb) => {

  const allowedTypes = /jpg|jpeg|png|webp/;

  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {

    return cb(null, true);

  } else {

    cb('Only images are allowed');

  }
};


// ==============================
// Multer Upload
// ==============================

const upload = multer({

  storage,

  limits: {
    fileSize: 5 * 1024 * 1024
  },

  fileFilter

});


// ==============================
// Routes
// ==============================


// Get all blogs
router.get('/', getAllBlogs);


// Get logged-in user blogs
router.get(
  '/my-blogs',
  authenticateToken,
  getMyBlogs
);


// Create blog
router.post(
  '/',
  authenticateToken,
  upload.single('image'),
  createBlog
);


// Update blog
router.put(
  '/:id',
  authenticateToken,
  upload.single('image'),
  updateBlog
);


// Delete blog
router.delete(
  '/:id',
  authenticateToken,
  deleteBlog
);


// Get single blog
router.get('/:id', getBlogById);


module.exports = router;