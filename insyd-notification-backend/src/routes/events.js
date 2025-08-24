// src/routes/events.js
const express = require('express');
const User = require('../models/User');
const Notification = require('../models/Notification');

const router = express.Router();

// POST an event (like, comment, follow)
router.post('/', async (req, res) => {
  const event = req.body;

  try {
    const user = await User.findOne({ userId: event.targetUserId });
    if (!user || !user.preferences || !user.preferences.inAppNotifications) {
      console.log(`User ${event.targetUserId} has disabled in-app notifications`);
      return res.status(200).json({ message: 'User has disabled notifications' });
    }

    let content = '';
    switch (event.type) {
      case 'like':
        content = `User ${event.sourceUserId} liked your post`;
        break;
      case 'comment':
        content = `User ${event.sourceUserId} commented on your post`;
        break;
      case 'follow':
        content = `User ${event.sourceUserId} started following you`;
        break;
      default:
        content = `You have a new notification`;
    }

    const notificationId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    await Notification.create({
      notificationId,
      userId: event.targetUserId,
      type: event.type,
      content,
      status: 'unread',
      timestamp: new Date()
    });

    console.log(`Notification created for user ${event.targetUserId}: ${content}`);
    res.status(201).json({ message: 'Notification created', content });
  } catch (error) {
    console.error('Error processing event:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
