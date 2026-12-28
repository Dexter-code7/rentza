const Order = require('../models/Order');
const User = require('../models/User');
const WalletTransaction = require('../models/WalletTransaction');
const { Op } = require('sequelize');

const getAllOrders = async (req, res) => {
  try {
    const { status, search } = req.query;
    const where = {};
    if (status && status !== 'All') {
      where.status = status;
    }
    if (search) {
      where[Op.or] = [
        { id: { [Op.like]: `%${search}%` } },
        { customerName: { [Op.like]: `%${search}%` } },
        { customerEmail: { [Op.like]: `%${search}%` } },
      ];
    }

    const orders = await Order.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
};

const getOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findByPk(userId);
    const orConditions = [{ userId: userId }];
    if (user?.email) {
      orConditions.push({ customerEmail: user.email });
    }
    const orders = await Order.findAll({
      where: {
        [Op.or]: orConditions
      },
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user orders', error: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching order', error: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    const data = req.body;
    const count = await Order.count();
    const id = data.id || `#ORD-${String(count + 101).padStart(3, '0')}`;
    const orderNumber = data.orderNumber || id.replace('#', '');

    const order = await Order.create({
      ...data,
      id,
      orderNumber,
      status: data.status || 'Pending',
      paymentStatus: data.paymentStatus || 'Pending'
    });

    // Deduct redeemed wallet coins if cashbackUsed > 0
    const usedCoins = parseFloat(data.cashbackUsed || 0);
    if (usedCoins > 0 && data.userId) {
      const user = await User.findByPk(data.userId);
      if (user) {
        const currentBal = parseFloat(user.walletBalance || 0);
        const deduct = Math.min(currentBal, usedCoins);
        if (deduct > 0) {
          await user.update({ walletBalance: (currentBal - deduct).toFixed(2) });
          await WalletTransaction.create({
            userId: user.id,
            amount: deduct,
            type: 'Debit',
            status: 'Used',
            description: `Redeemed on Event Order ${id}`
          });
        }
      }
    }

    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
};

const updateOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    await order.update(req.body);

    // If order is completed, award cashback if configured
    if (req.body.status === 'Completed' && order.cashbackEarned > 0) {
      const user = await User.findByPk(order.userId);
      if (user) {
        const newBal = (parseFloat(user.walletBalance || 0) + parseFloat(order.cashbackEarned)).toFixed(2);
        await user.update({ walletBalance: newBal });
        await WalletTransaction.create({
          userId: user.id,
          amount: order.cashbackEarned,
          type: 'Credit',
          description: `Order completion cashback reward for ${order.id}`
        });
      }
    }

    res.json(order);
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ message: 'Error updating order', error: error.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    await order.destroy();
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting order', error: error.message });
  }
};

module.exports = {
  getAllOrders,
  getOrdersByUser,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};

