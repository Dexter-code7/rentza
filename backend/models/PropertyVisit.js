const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const PropertyVisit = sequelize.define('PropertyVisit', {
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
  clientName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  visitDate: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  visitSlot: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tourType: {
    type: DataTypes.STRING,
    defaultValue: 'In-Person Physical Visit',
  },
  urgency: {
    type: DataTypes.STRING,
    defaultValue: 'Within 7 days',
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Confirmed', 'Completed', 'Cancelled'),
    defaultValue: 'Pending',
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  agentName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  agentPhone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  agentEmail: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  gatePassCode: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  meetingInstructions: {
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

module.exports = PropertyVisit;

