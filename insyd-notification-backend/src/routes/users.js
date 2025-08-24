const express = require('express');
const User = require('../models/User');

const router = express.Router();

// Create a new user
router.post('/', async (req, res) => {
  try {
    const { userId, username, email, preferences } = req.body;

    // Basic validation
    if (!userId || !username || !email) {
      return res.status(400).json({ error: 'userId, username, and email are required' });
    }

    const user = await User.create({
      userId,
      username,
      email,
      preferences: preferences || {
        emailNotifications: true,
        pushNotifications: true,
        inAppNotifications: true
      }
    });

    res.status(201).json(user);

  } catch (error) {
    console.error('Error creating user:', error);

    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({ error: 'User ID already exists' });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: messages.join(', ') });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user by ID
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findOne({ userId });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);

  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user preferences
router.patch('/:userId/preferences', async (req, res) => {
  try {
    const { userId } = req.params;
    const { preferences } = req.body;

    if (!preferences) {
      return res.status(400).json({ error: 'Preferences data is required' });
    }

    const user = await User.findOneAndUpdate(
      { userId },
      { preferences, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);

  } catch (error) {
    console.error('Error updating user preferences:', error);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: messages.join(', ') });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
