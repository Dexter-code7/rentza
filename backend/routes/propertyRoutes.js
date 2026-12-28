const express = require('express');
const router = express.Router();
const {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getAllVisits,
  createVisit,
  updateVisitStatus,
  getAllLeases,
  createLease,
  approveLeaseCashback,
  rejectLeaseCashback,
} = require('../controllers/propertyController');

// Visits
router.get('/visits/all', getAllVisits);
router.post('/visits', createVisit);
router.put('/visits/:id', updateVisitStatus);

// Leases
router.get('/leases/all', getAllLeases);
router.post('/leases', createLease);
router.put('/leases/:id/approve', approveLeaseCashback);
router.put('/leases/:id/reject', rejectLeaseCashback);

// Properties CRUD
router.get('/', getAllProperties);
router.post('/', createProperty);
router.get('/:id', getPropertyById);
router.put('/:id', updateProperty);
router.delete('/:id', deleteProperty);

module.exports = router;

