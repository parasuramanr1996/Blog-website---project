const User = require('../models/User');

exports.updateProfileImage = async (req, res) => {
  try {
    const userId = req.user.id; 

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    
    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

   
    const updatedUser = await User.findByIdAndUpdate(userId, { image: imageUrl });

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    
    res.json({ 
      user: {
        id: updatedUser.id,
        name: updatedUser.name || updatedUser.name, 
        email: updatedUser.email,
        image: updatedUser.image
      } 
    });

  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).json({ message: err.message });
  }
};