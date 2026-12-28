const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  orderNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  customerName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  customerEmail: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  customerPhone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  eventDate: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  deliveryAddress: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  depositAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
  },
  cashbackUsed: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
  },
  cashbackEarned: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
  },
  status: {
    type: DataTypes.ENUM(
      'Draft', 
      'Pending', 
      'In Progress', 
      'Scheduled', 
      'Out For Delivery', 
      'Delivered', 
      'Completed', 
      'Cancelled'
    ),
    defaultValue: 'In Progress',
  },
  paymentStatus: {
    type: DataTypes.ENUM('Pending', 'Partial', 'Paid', 'Refunded'),
    defaultValue: 'Paid',
  },
  items: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() {
      const raw = this.getDataValue('items');
      try {
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    set(val) {
      this.setDataValue('items', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  timestamps: true,
});

module.exports = Order;

