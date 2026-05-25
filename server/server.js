const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const multer = require('multer'); 

dotenv.config();
const app = express();

// Ensure 'uploads' directory exists on startup so multer doesn't fail
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir);
}

// ==============================
// Multer Storage Configuration 
// ==============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir); 
  },
  filename: (req, file, cb) => {
    
    cb(null, Date.now() + path.extname(file.originalname));
  }
});


const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only images (jpg, jpeg, png, gif) are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, 
  fileFilter: fileFilter
});


app.set('upload', upload);

// ==============================
// Middleware
// ==============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// Static Folder
// ==============================
app.use('/uploads', express.static(uploadsDir));

// ==============================
// Routes
// ==============================
app.use('/api/auth', require('./Routes/authRoutes'));
app.use('/api/blogs', require('./Routes/blogRoutes'));
app.use('/api/user', require('./Routes/userRoutes'));

// Test Route
app.get('/', (req, res) => {
  res.send('✅ MyBlog Backend is Running with Multer Support!');
});

// ==============================
// Server Start
// ==============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});