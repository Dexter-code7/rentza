const express = require('express');
const router = express.Router();
const { getAllUsers, toggleCashback, createUser, updateKarma, updateUser, deleteUser } = require('../controllers/userController');

router.get('/', getAllUsers);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);
router.put('/:id/toggle-cashback', toggleCashback);
router.put('/:id/karma', updateKarma);

router.get('/test-karma', async (req, res) => {
  try {
     const user = await require('../models/User').findOne({ where: { role: 'Vendor' } });
     user.karmaScore = 55;
     await user.save();
     res.json({ success: true, user });
  } catch (err) {
     res.status(500).json({ error: err.message, stack: err.stack });
  }
});

module.exports = router;
