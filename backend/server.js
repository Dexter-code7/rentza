const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { sequelize, initializeDB } = require('./config/db');

// Models
const User = require('./models/User');
const WalletTransaction = require('./models/WalletTransaction');
const BidRequest = require('./models/BidRequest');
const Bid = require('./models/Bid');
const Property = require('./models/Property');
const PropertyVisit = require('./models/PropertyVisit');
const PropertyLease = require('./models/PropertyLease');
const Product = require('./models/Product');
const Quotation = require('./models/Quotation');
const Order = require('./models/Order');
const Wishlist = require('./models/Wishlist');
const BulkBuyingInterest = require('./models/BulkBuyingInterest');

const { seedDatabase } = require('./seed-data');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/wallet', require('./routes/walletRoutes'));
app.use('/api/bids', require('./routes/bidRoutes'));
app.use('/api/properties', require('./routes/propertyRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/quotations', require('./routes/quotationRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/wishlist', require('./routes/wishlistRoutes'));
app.use('/api/stats', require('./routes/statsRoutes'));
app.use('/api/bulk-buying', require('./routes/bulkBuyingRoutes'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'RENTZA Enterprise ERP & CRM API is running', 
    timestamp: new Date().toISOString() 
  });
});

// Debug endpoints
app.get('/api/debug-users', async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

app.get('/api/debug-bids', async (req, res) => {
  const bids = await Bid.findAll({ include: [{ model: User, as: 'vendor' }] });
  res.json(bids);
});

const PORT = process.env.PORT || 5000;

// Sync Database and Start Server
initializeDB().then(() => {
  return sequelize.sync();
}).then(async () => {
  console.log('Database synced successfully with all models');

  // Seed default data if database is empty
  try {
    await seedDatabase();
  } catch (err) {
    console.error('Database seeding error:', err);
  }

  app.listen(PORT, () => {
    console.log(`RENTZA Backend Server is running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to initialize/sync database:', err);
});
