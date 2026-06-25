const express = require('express');
const User = require('../models/User');
const Assessment = require('../models/Assessment');
const ActivityLog = require('../models/ActivityLog');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/candidates', auth, adminOnly, async (req, res) => {
  try {
    const users = await User.find({ role: 'candidate' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/submissions', auth, adminOnly, async (req, res) => {
  try {
    const submissions = await Assessment.find().populate('candidate', 'name email').sort({ submittedAt: -1 });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/activities', auth, adminOnly, async (req, res) => {
  try {
    const logs = await ActivityLog.find().populate('candidate', 'name email').sort({ timestamp: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
