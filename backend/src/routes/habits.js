// src/routes/habits.js
const express = require('express');
const {
  createHabit,
  listHabits,
  getHabit,
  updateHabit,
  deleteHabit,
  trackHabit,
  getTrack
} = require('../controllers/habitController');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.post('/', createHabit);
router.get('/', listHabits);
router.get('/:id', getHabit);
router.put('/:id', updateHabit);
router.delete('/:id', deleteHabit);

// tracking
router.post('/:id/track', trackHabit);
router.get('/:id/track/:date', getTrack);

module.exports = router;
