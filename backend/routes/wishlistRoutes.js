const express = require('express');
const router = express.Router();
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} = require('../controllers/wishlistController');

router.get('/user/:userId', getWishlist);
router.post('/user/:userId', addToWishlist);
router.delete('/user/:userId/:itemId', removeFromWishlist);

module.exports = router;

