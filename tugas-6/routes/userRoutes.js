const express = require('express');
const router = express.Router();
const User = require('../models/userModel');

// ✅ CREATE User
router.post('/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const user = new User({ name, email, age });
    await user.save();
    res.status(201).json({ message: 'User created successfully!', user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ GET All Users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;