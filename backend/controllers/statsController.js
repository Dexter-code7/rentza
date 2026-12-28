const Order = require('../models/Order');
const Quotation = require('../models/Quotation');
const Property = require('../models/Property');
const PropertyVisit = require('../models/PropertyVisit');
const PropertyLease = require('../models/PropertyLease');
const Product = require('../models/Product');
const User = require('../models/User');
const WalletTransaction = require('../models/WalletTransaction');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalProperties = await Property.count();
    const totalProducts = await Product.count();
    const totalOrders = await Order.count();
    const activeOrders = await Order.count({ where: { status: 'In Progress' } });
    const pendingQuotes = await Quotation.count({ where: { status: 'Pending Review' } });
    const scheduledVisits = await PropertyVisit.count({ where: { status: 'Confirmed' } });
    const activeLeases = await PropertyLease.count({ where: { agreementStatus: 'Signed & Registered' } });

    // Calculate revenue from orders
    const orders = await Order.findAll();
    let totalRevenue = 0;
    let totalOrderDeposits = 0;
    orders.forEach(o => {
      totalRevenue += parseFloat(o.totalAmount || 0);
      totalOrderDeposits += parseFloat(o.depositAmount || 0);
    });

    // Calculate monthly rent roll and lease deposits
    const leases = await PropertyLease.findAll();
    let monthlyRentRoll = 0;
    let totalLeaseDeposits = 0;
    leases.forEach(l => {
      monthlyRentRoll += parseFloat(l.monthlyRent || 0);
      totalLeaseDeposits += parseFloat(l.securityDeposit || 0);
    });

    // Calculate total cashback issued
    const transactions = await WalletTransaction.findAll({ where: { type: 'Credit' } });
    let totalCashback = 0;
    transactions.forEach(t => {
      totalCashback += parseFloat(t.amount || 0);
    });

    const recentOrders = await Order.findAll({
      limit: 6,
      order: [['createdAt', 'DESC']]
    });

    const recentVisits = await PropertyVisit.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']]
    });

    const recentQuotes = await Quotation.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']]
    });

    const totalGMV = totalRevenue + (monthlyRentRoll * 12);
    const netRevenue = (totalRevenue * 0.18) + (monthlyRentRoll * 0.08);
    const escrowReserve = totalLeaseDeposits + totalOrderDeposits;

    res.json({
      totalRevenue: totalRevenue.toFixed(2),
      monthlyRentRoll: monthlyRentRoll.toFixed(2),
      totalGMV: totalGMV.toFixed(2),
      netRevenue: netRevenue.toFixed(2),
      escrowReserve: escrowReserve.toFixed(2),
      activeOrders,
      totalOrders,
      totalUsers,
      totalProperties,
      totalProducts,
      pendingQuotes,
      scheduledVisits,
      activeLeases,
      totalCashback: totalCashback.toFixed(2),
      recentOrders,
      recentVisits,
      recentQuotes
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ message: 'Error fetching dashboard stats', error: error.message });
  }
};

const getUserDashboardStats = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findByPk(userId);

    const pendingQuotations = await Quotation.count({
      where: {
        userId,
        status: 'Pending Review'
      }
    });

    const activeRentals = await Order.count({
      where: {
        userId,
        status: 'In Progress'
      }
    });

    const totalOrders = await Order.count({
      where: {
        userId
      }
    });

    const recentOrders = await Order.findAll({
      where: { userId },
      limit: 5,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      userName: user ? user.name : 'Customer',
      walletBalance: user ? user.walletBalance : '0.00',
      pendingQuotations,
      activeRentals,
      totalOrders,
      recentOrders
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user stats', error: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getUserDashboardStats,
};

