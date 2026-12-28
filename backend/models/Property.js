const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Property = sequelize.define('Property', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    defaultValue: 'apartments',
  },
  categoryName: {
    type: DataTypes.STRING,
    defaultValue: 'Apartment',
  },
  type: {
    type: DataTypes.STRING,
    defaultValue: 'Entire Home',
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bhk: {
    type: DataTypes.STRING,
    defaultValue: '2 BHK',
  },
  carpetArea: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  furnishing: {
    type: DataTypes.STRING,
    defaultValue: 'Fully Furnished',
  },
  monthlyRent: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  securityDeposit: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  cashbackPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 2.50,
  },
  cashbackAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 4.9,
  },
  reviewsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },
  isFeatured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isInstantBook: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  bulkBuyingEnabled: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  bulkBuyingDiscount: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 18.00,
  },
  bulkTargetUnits: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },
  bulkEstimatedPrice: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: true,
  },
  availableFrom: {
    type: DataTypes.STRING,
    defaultValue: 'Immediately',
  },
  amenities: {
    type: DataTypes.TEXT, // Stored as JSON string
    defaultValue: '[]',
    get() {
      const raw = this.getDataValue('amenities');
      try {
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    set(val) {
      this.setDataValue('amenities', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  images: {
    type: DataTypes.TEXT, // Stored as JSON string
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
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  leaseTerms: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('Available', 'Rented', 'Under Maintenance', 'Pending Approval'),
    defaultValue: 'Available',
  }
}, {
  timestamps: true,
});

module.exports = Property;

