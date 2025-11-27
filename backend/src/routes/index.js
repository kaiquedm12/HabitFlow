// src/routes/index.js
const express = require('express');
const authRoutes = require('./auth');
const habitRoutes = require('./habits');
const dashboardRoutes = require('./dashboard');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/habits', habitRoutes);
router.use('/dashboard', dashboardRoutes);

router.get('/', (req, res) => res.json({ ok: true, version: '1.0.0' }));

module.exports = router;
