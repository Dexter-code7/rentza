const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getUserDashboardStats,
} = require('../controllers/statsController');

router.get('/dashboard', getDashboardStats);
router.get('/user/:userId', getUserDashboardStats);

module.exports = router;

