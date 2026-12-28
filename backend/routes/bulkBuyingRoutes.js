const express = require('express');
const router = express.Router();
const bulkBuyingController = require('../controllers/bulkBuyingController');

// Public / User routes
router.post('/interest', bulkBuyingController.expressInterest);
router.get('/user/:userId', bulkBuyingController.getUserInterests);

// Admin routes
router.get('/admin/summary', bulkBuyingController.getAdminSummary);
router.get('/admin/all', bulkBuyingController.getAllInterests);
router.get('/admin/property/:propertyId', bulkBuyingController.getInterestsByProperty);
router.put('/admin/:id/status', bulkBuyingController.updateInterestStatus);

module.exports = router;

