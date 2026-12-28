const express = require('express');
const router = express.Router();
const {
  getAllQuotations,
  getQuotationsByUser,
  getQuotationById,
  createQuotation,
  updateQuotation,
  deleteQuotation,
} = require('../controllers/quotationController');

router.get('/', getAllQuotations);
router.get('/user/:userId', getQuotationsByUser);
router.post('/', createQuotation);
router.get('/:id', getQuotationById);
router.put('/:id', updateQuotation);
router.delete('/:id', deleteQuotation);

module.exports = router;

