const express = require('express');
const router = express.Router();
const { getTransactions, issueCredit, getUserWallet } = require('../controllers/walletController');

router.get('/', getTransactions);
router.post('/issue', issueCredit);
router.get('/user/:userId', getUserWallet);

module.exports = router;
