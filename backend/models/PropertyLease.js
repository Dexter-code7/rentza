const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const PropertyLease = sequelize.define('PropertyLease', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  propertyId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  propertyTitle: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  city: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  tenantName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tenantPhone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tenantEmail: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  monthlyRent: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  securityDeposit: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  leaseMonths: {
    type: DataTypes.INTEGER,
    defaultValue: 11,
  },
  cashbackPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 2.50,
  },
  cashbackAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  leaseStartDate: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  agreementStatus: {
    type: DataTypes.ENUM('Draft', 'Document Verification', 'Agreement Drafted', 'Signed & Registered'),
    defaultValue: 'Document Verification',
  },
  cashbackStatus: {
    type: DataTypes.ENUM('Pending Verification', 'Approved & Credited', 'Rejected'),
    defaultValue: 'Pending Verification',
  },
  creditedDate: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  }
}, {
  timestamps: true,
});

module.exports = PropertyLease;

