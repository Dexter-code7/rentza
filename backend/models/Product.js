const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sku: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    defaultValue: 'Furniture',
  },
  catId: {
    type: DataTypes.STRING,
    defaultValue: 'furniture',
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  deposit: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
  },
  delivery: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },
  reserved: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.ENUM('Available', 'Low Stock', 'Out of Stock', 'Inactive'),
    defaultValue: 'Available',
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  features: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() {
      const raw = this.getDataValue('features');
      try {
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    set(val) {
      this.setDataValue('features', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  images: {
    type: DataTypes.TEXT,
    defaultValue: '[]',
    get() {
      const raw = this.getDataValue('images');
      try {
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    set(val) {
      this.setDataValue('images', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 4.9,
  },
  reviews: {
    type: DataTypes.INTEGER,
    defaultValue: 25,
  }
}, {
  timestamps: true,
});

module.exports = Product;

