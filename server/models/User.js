const db = require('../Config/db')

const User = {

  // Find user by ID
  findById: async (id) => {

    const [rows] = await db.promise().query(
      'SELECT * FROM users WHERE id = ?',
      [id]
    )

    return rows[0]
  },

  // Update profile image
  findByIdAndUpdate: async (id, updateData) => {

    // Update image
    await db.promise().query(
      'UPDATE users SET image = ? WHERE id = ?',
      [updateData.image, id]
    )

    // Get updated user data
    const [rows] = await db.promise().query(
      'SELECT id, name, email, image FROM users WHERE id = ?',
      [id]
    )

    return rows[0]
  }

}

module.exports = User