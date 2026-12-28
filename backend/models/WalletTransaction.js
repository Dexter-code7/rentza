const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const WalletTransaction = sequelize.define('WalletTransaction', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => `TX-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  type: {
    type: DataTypes.ENUM('Credit', 'Debit'),
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Available', 'Used', 'Locked', 'Expired'),
    defaultValue: 'Available',
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  }
}, {
  timestamps: true,
});

// Relationships
User.hasMany(WalletTransaction, { foreignKey: 'userId', as: 'transactions' });
WalletTransaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = WalletTransaction;
