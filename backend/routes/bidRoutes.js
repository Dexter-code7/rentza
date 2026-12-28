const express = require('express');
const router = express.Router();
const {
  createBidRequest,
  getAllBidRequests,
  acceptBid,
  getOpenBidRequests,
  submitBid,
  getVendorBids,
  deleteBidRequest
} = require('../controllers/bidController');

// Admin Routes
router.post('/requests', createBidRequest);
router.get('/requests', getAllBidRequests);
router.delete('/requests/:requestId', deleteBidRequest);
router.put('/:bidId/accept', acceptBid);

// Vendor Routes
router.get('/requests/open', getOpenBidRequests);
router.post('/requests/:requestId/bid', submitBid);
router.get('/vendor/:vendorId', getVendorBids);

module.exports = router;
