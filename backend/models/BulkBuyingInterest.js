const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const BulkBuyingInterest = sequelize.define('BulkBuyingInterest', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  propertyId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  propertyTitle: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  propertyLocation: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  propertyCity: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  userName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  userEmail: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  userPhone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  unitsInterested: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  budgetBracket: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  financingMode: {
    type: DataTypes.STRING,
    defaultValue: 'Pre-Approved Home Loan',
  },
  targetTimeline: {
    type: DataTypes.STRING,
    defaultValue: '1 - 3 Months',
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('Pending Review', 'Contacted', 'Group Assembled', 'LOI Signed', 'Closed'),
    defaultValue: 'Pending Review',
  },
  adminNotes: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  timestamps: true,
  tableName: 'BulkBuyingInterests'
});

module.exports = BulkBuyingInterest;

