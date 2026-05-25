const db = require('../config/db');

// ==============================
// Get All Blogs
// ==============================
const getAllBlogs = (req, res) => {
  db.query(
    `
      SELECT 
        blogs.*, 
        users.name AS authorName, 
        users.image AS authorImage 
      FROM blogs
      JOIN users 
      ON blogs.userId = users.id
      ORDER BY blogs.createdAt DESC
    `,
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: 'Server error'
        });
      }
      res.json(results);
    }
  );
};

// ==============================
// Get Single Blog 
// ==============================
const getBlogById = (req, res) => {
  db.query(
    `
      SELECT 
        blogs.*, 
        users.name AS authorName, 
        users.image AS authorImage 
      FROM blogs
      JOIN users 
      ON blogs.userId = users.id 
      WHERE blogs.id = ?
    `,
    [req.params.id],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: 'Server error'
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          message: 'Blog not found'
        });
      }

      res.json(results[0]);
    }
  );
};

// ==============================
// Create Blog
// ==============================
const createBlog = (req, res) => {
  const { title, content, category } = req.body;
  const userId = req.user.id;

  const image = req.file
    ? `http://localhost:5000/uploads/${req.file.filename}`
    : '';

  db.query(
    `
    INSERT INTO blogs 
    (title, content, category, image, userId) 
    VALUES (?, ?, ?, ?, ?)
    `,
    [title, content, category, image, userId],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: 'Server error'
        });
      }

      res.status(201).json({
        message: 'Blog created successfully',
        id: result.insertId
      });
    }
  );
};

// ==============================
// Get Logged-in User Blogs 
// ==============================
const getMyBlogs = (req, res) => {
  const userId = req.user.id;

  db.query(
    `
    SELECT 
      blogs.*, 
      users.name AS authorName, 
      users.image AS authorImage 
    FROM blogs
    JOIN users 
    ON blogs.userId = users.id
    WHERE blogs.userId = ?
    ORDER BY blogs.createdAt DESC
    `,
    [userId],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: 'Server error'
        });
      }
      res.json(results);
    }
  );
};

// ==============================
// Update Blog
// ==============================
const updateBlog = (req, res) => {
  const { title, content, category } = req.body;
  const blogId = req.params.id;
  const userId = req.user.id;

  // If new image uploaded
  const image = req.file
    ? `http://localhost:5000/uploads/${req.file.filename}`
    : req.body.oldImage;

  db.query(
    `
    UPDATE blogs 
    SET 
      title = ?, 
      content = ?, 
      category = ?, 
      image = ? 
    WHERE id = ? AND userId = ?
    `,
    [title, content, category, image, blogId, userId],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: 'Server error'
        });
      }

      if (result.affectedRows === 0) {
        return res.status(403).json({
          message: 'Not authorized'
        });
      }

      res.json({
        message: 'Blog updated successfully'
      });
    }
  );
};

// ==============================
// Delete Blog
// ==============================
const deleteBlog = (req, res) => {
  const userId = req.user.id;
  const blogId = req.params.id;

  db.query(
    `
    DELETE FROM blogs 
    WHERE id = ? AND userId = ?
    `,
    [blogId, userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: 'Server error'
        });
      }

      if (result.affectedRows === 0) {
        return res.status(403).json({
          message: 'Not authorized'
        });
      }

      res.json({
        message: 'Blog deleted successfully'
      });
    }
  );
};

// ==============================
// Export
// ==============================
module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  getMyBlogs,
  updateBlog,
  deleteBlog
};