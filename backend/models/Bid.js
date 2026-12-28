const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const BidRequest = require('./BidRequest');
const User = require('./User');

const Bid = sequelize.define('Bid', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  bidRequestId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: BidRequest,
      key: 'id'
    }
  },
  vendorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  bidAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  proposal: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Accepted', 'Rejected'),
    defaultValue: 'Pending',
  }
}, {
  timestamps: true,
});

// Relationships
BidRequest.hasMany(Bid, { foreignKey: 'bidRequestId', as: 'bids' });
Bid.belongsTo(BidRequest, { foreignKey: 'bidRequestId', as: 'bidRequest' });

User.hasMany(Bid, { foreignKey: 'vendorId', as: 'vendorBids' });
Bid.belongsTo(User, { foreignKey: 'vendorId', as: 'vendor' });

module.exports = Bid;
