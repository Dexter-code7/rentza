const Quotation = require('../models/Quotation');
const Order = require('../models/Order');
const User = require('../models/User');
const { Op } = require('sequelize');

const getAllQuotations = async (req, res) => {
  try {
    const { status, search } = req.query;
    const where = {};
    if (status && status !== 'All') {
      where.status = status;
    }
    if (search) {
      where[Op.or] = [
        { quoteNumber: { [Op.like]: `%${search}%` } },
        { clientName: { [Op.like]: `%${search}%` } },
        { clientEmail: { [Op.like]: `%${search}%` } },
        { id: { [Op.like]: `%${search}%` } },
      ];
    }

    const quotes = await Quotation.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });
    res.json(quotes);
  } catch (error) {
    console.error('Error fetching quotations:', error);
    res.status(500).json({ message: 'Error fetching quotations', error: error.message });
  }
};

const getQuotationsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findByPk(userId);
    const orConditions = [{ userId: userId }];
    if (user?.email) {
      orConditions.push({ clientEmail: user.email });
    }
    const quotes = await Quotation.findAll({
      where: {
        [Op.or]: orConditions
      },
      order: [['createdAt', 'DESC']]
    });
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user quotations', error: error.message });
  }
};

const getQuotationById = async (req, res) => {
  try {
    const quote = await Quotation.findByPk(req.params.id);
    if (!quote) {
      return res.status(404).json({ message: 'Quotation not found' });
    }
    res.json(quote);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quotation', error: error.message });
  }
};

const createQuotation = async (req, res) => {
  try {
    const data = req.body;
    const count = await Quotation.count();
    const id = data.id || `QT-2026-${String(count + 1).padStart(3, '0')}`;
    const quoteNumber = data.quoteNumber || id;

    const quotation = await Quotation.create({
      ...data,
      id,
      quoteNumber,
      status: data.status || 'Pending Review'
    });
    res.status(201).json(quotation);
  } catch (error) {
    console.error('Error creating quotation:', error);
    res.status(500).json({ message: 'Error creating quotation', error: error.message });
  }
};

const updateQuotation = async (req, res) => {
  try {
    const quote = await Quotation.findByPk(req.params.id);
    if (!quote) {
      return res.status(404).json({ message: 'Quotation not found' });
    }
    await quote.update(req.body);

    // If quotation was approved/converted, ensure an order exists
    if (req.body.status === 'Approved' || req.body.status === 'Converted') {
      const existingOrder = await Order.findOne({ where: { orderNumber: `ORD-${quote.id.replace('QT-', '')}` } });
      if (!existingOrder) {
        const orderCount = await Order.count();
        await Order.create({
          id: `#ORD-${String(orderCount + 100).padStart(3, '0')}`,
          orderNumber: `ORD-${quote.id.replace('QT-', '')}`,
          userId: quote.userId,
          customerName: quote.clientName,
          customerEmail: quote.clientEmail,
          customerPhone: quote.clientPhone,
          eventDate: quote.eventDate || 'Upcoming',
          totalAmount: quote.expectedValue || 1200.00,
          status: 'In Progress',
          paymentStatus: 'Paid',
          items: quote.items || [],
          notes: `Converted from Quotation ${quote.id}`
        });
      }
    }

    res.json(quote);
  } catch (error) {
    console.error('Error updating quotation:', error);
    res.status(500).json({ message: 'Error updating quotation', error: error.message });
  }
};

const deleteQuotation = async (req, res) => {
  try {
    const quote = await Quotation.findByPk(req.params.id);
    if (!quote) {
      return res.status(404).json({ message: 'Quotation not found' });
    }
    await quote.destroy();
    res.json({ message: 'Quotation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting quotation', error: error.message });
  }
};

module.exports = {
  getAllQuotations,
  getQuotationsByUser,
  getQuotationById,
  createQuotation,
  updateQuotation,
  deleteQuotation,
};

