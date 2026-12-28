const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Quotation = sequelize.define('Quotation', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  quoteNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  clientName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  clientEmail: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  clientPhone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  employeeName: {
    type: DataTypes.STRING,
    defaultValue: 'Neha Gupta',
  },
  eventTitle: {
    type: DataTypes.STRING,
    defaultValue: 'Wedding / Corporate Event',
  },
  eventDate: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  eventLocation: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  expectedValue: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
  },
  status: {
    type: DataTypes.ENUM(
      'Draft', 
      'New', 
      'Assigned', 
      'Contacted', 
      'Pending Review', 
      'Sent', 
      'Negotiation', 
      'Approved', 
      'Rejected', 
      'Converted'
    ),
    defaultValue: 'Pending Review',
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

module.exports = Quotation;

