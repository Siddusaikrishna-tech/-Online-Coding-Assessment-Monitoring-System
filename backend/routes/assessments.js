const express = require('express');
const Assessment = require('../models/Assessment');
const ActivityLog = require('../models/ActivityLog');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/submit', auth, async (req, res) => {
  const { questionId, questionTitle, question, answer, events } = req.body;

  try {
    const assessment = new Assessment({
      candidate: req.user.id,
      questionId,
      questionTitle,
      question,
      answer
    });
    await assessment.save();

    if (Array.isArray(events) && events.length > 0) {
      const logs = events.map((event) => ({
        candidate: req.user.id,
        eventType: event.type,
        details: event.details || '',
        timestamp: event.timestamp ? new Date(event.timestamp) : Date.now()
      }));
      await ActivityLog.insertMany(logs);
    }

    res.json({ message: 'Assessment submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const assessments = await Assessment.find({ candidate: req.user.id }).sort({ submittedAt: -1 });
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
