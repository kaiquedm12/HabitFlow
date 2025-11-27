// src/routes/dashboard.js
const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');
const { overview, streaks } = require('../controllers/dashboardController');

const router = express.Router();
router.use(authenticate);

router.get('/overview', overview);
router.get('/streaks/:habitId', streaks);

module.exports = router;
