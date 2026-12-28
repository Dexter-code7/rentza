const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const BidRequest = sequelize.define('BidRequest', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  maxCost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  eventDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('Open', 'Closed', 'Awarded'),
    defaultValue: 'Open',
  }
}, {
  timestamps: true,
});

module.exports = BidRequest;
