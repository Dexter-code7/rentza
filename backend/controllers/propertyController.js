const Property = require('../models/Property');
const PropertyVisit = require('../models/PropertyVisit');
const PropertyLease = require('../models/PropertyLease');
const User = require('../models/User');
const WalletTransaction = require('../models/WalletTransaction');
const { Op } = require('sequelize');

// --- PROPERTIES CRUD ---

const getAllProperties = async (req, res) => {
  try {
    const { city, category, bhk, search } = req.query;
    const where = {};

    if (city && city !== 'all') {
      where.city = city;
    }
    if (category && category !== 'all') {
      where.category = category;
    }
    if (bhk && bhk !== 'all') {
      where.bhk = { [Op.like]: `%${bhk}%` };
    }
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { location: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } }
      ];
    }

    const properties = await Property.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });
    res.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ message: 'Error fetching properties', error: error.message });
  }
};

const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching property', error: error.message });
  }
};

const createProperty = async (req, res) => {
  try {
    const data = req.body;
    const id = data.id || `PROP-${(data.city || 'MUM').slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const property = await Property.create({
      ...data,
      id
    });
    res.status(201).json(property);
  } catch (error) {
    console.error('Error creating property:', error);
    res.status(500).json({ message: 'Error creating property', error: error.message });
  }
};

const updateProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    await property.update(req.body);
    res.json(property);
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(500).json({ message: 'Error updating property', error: error.message });
  }
};

const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    await property.destroy();
    res.json({ message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting property', error: error.message });
  }
};

// --- PROPERTY VISITS ---

const getAllVisits = async (req, res) => {
  try {
    const { email, userId } = req.query;
    let where = {};
    if (userId) {
      where.userId = userId;
    } else if (email) {
      where.email = email;
    }
    const visits = await PropertyVisit.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });
    res.json(visits);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching visits', error: error.message });
  }
};

const createVisit = async (req, res) => {
  try {
    const data = req.body;
    const id = `VISIT-${Math.floor(100 + Math.random() * 900)}`;
    const visit = await PropertyVisit.create({
      ...data,
      id,
      status: data.status || 'Pending'
    });
    res.status(201).json(visit);
  } catch (error) {
    console.error('Error booking visit:', error);
    res.status(500).json({ message: 'Error booking visit', error: error.message });
  }
};

const updateVisitStatus = async (req, res) => {
  try {
    const visit = await PropertyVisit.findByPk(req.params.id);
    if (!visit) {
      return res.status(404).json({ message: 'Visit not found' });
    }
    const updateData = {};
    if (req.body.status !== undefined) updateData.status = req.body.status;
    if (req.body.agentName !== undefined) updateData.agentName = req.body.agentName;
    if (req.body.agentPhone !== undefined) updateData.agentPhone = req.body.agentPhone;
    if (req.body.agentEmail !== undefined) updateData.agentEmail = req.body.agentEmail;
    if (req.body.gatePassCode !== undefined) updateData.gatePassCode = req.body.gatePassCode;
    if (req.body.meetingInstructions !== undefined) updateData.meetingInstructions = req.body.meetingInstructions;
    if (req.body.visitSlot !== undefined) updateData.visitSlot = req.body.visitSlot;
    if (req.body.visitDate !== undefined) updateData.visitDate = req.body.visitDate;
    if (req.body.notes !== undefined) updateData.notes = req.body.notes;

    await visit.update(updateData);
    res.json(visit);
  } catch (error) {
    res.status(500).json({ message: 'Error updating visit', error: error.message });
  }
};

// --- LEASES & CASHBACK ---

const getAllLeases = async (req, res) => {
  try {
    const leases = await PropertyLease.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(leases);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching leases', error: error.message });
  }
};

const createLease = async (req, res) => {
  try {
    const data = req.body;
    const id = `LEASE-${(data.city || 'MUM').slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const lease = await PropertyLease.create({
      ...data,
      id
    });
    res.status(201).json(lease);
  } catch (error) {
    res.status(500).json({ message: 'Error creating lease', error: error.message });
  }
};

const approveLeaseCashback = async (req, res) => {
  try {
    const lease = await PropertyLease.findByPk(req.params.id);
    if (!lease) {
      return res.status(404).json({ message: 'Lease agreement not found' });
    }

    const today = new Date().toISOString().split('T')[0];
    await lease.update({
      cashbackStatus: 'Approved & Credited',
      agreementStatus: 'Signed & Registered',
      creditedDate: today
    });

    // Credit tenant wallet if user exists in database
    let user = null;
    if (lease.userId) {
      user = await User.findByPk(lease.userId);
    }
    if (!user && lease.tenantEmail) {
      user = await User.findOne({ where: { email: lease.tenantEmail } });
    }
    if (!user && lease.tenantPhone) {
      user = await User.findOne({ where: { phone: lease.tenantPhone } });
    }
    // Fallback: if user is logged in as standard customer 'user@rentza.com'
    if (!user) {
      user = await User.findOne({ where: { email: 'user@rentza.com' } });
    }

    if (user && lease.cashbackAmount) {
      const creditAmt = parseFloat(lease.cashbackAmount);
      const newBal = (parseFloat(user.walletBalance || 0) + creditAmt).toFixed(2);
      await user.update({
        walletBalance: newBal,
        cashbackEnabled: true
      });

      await WalletTransaction.create({
        userId: user.id,
        amount: creditAmt,
        type: 'Credit',
        description: `Rent Cashback Reward: ${lease.propertyTitle} (${lease.cashbackPercentage}%)`
      });
    }

    res.json({ message: 'Cashback approved and credited to wallet', lease });
  } catch (error) {
    console.error('Error approving lease cashback:', error);
    res.status(500).json({ message: 'Error approving cashback', error: error.message });
  }
};

const rejectLeaseCashback = async (req, res) => {
  try {
    const lease = await PropertyLease.findByPk(req.params.id);
    if (!lease) {
      return res.status(404).json({ message: 'Lease agreement not found' });
    }
    await lease.update({
      cashbackStatus: 'Rejected',
      notes: req.body.reason || 'Cashback claim rejected due to invalid lease documentation.'
    });
    res.json({ message: 'Cashback claim rejected', lease });
  } catch (error) {
    res.status(500).json({ message: 'Error rejecting cashback', error: error.message });
  }
};

module.exports = {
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
};

