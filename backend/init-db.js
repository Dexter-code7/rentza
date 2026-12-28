const mysql = require('mysql2/promise');
require('dotenv').config();

async function initializeDatabase() {
  const host = process.env.DB_HOST || '127.0.0.1';
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';
  const dbName = process.env.DB_NAME || 'rentza_db';

  console.log(`\n========================================`);
  console.log(`🚀 Initializing Database: ${dbName}`);
  console.log(`========================================\n`);

  try {
    // 1. Create Database if not exists
    console.log(`[1/4] Connecting to MySQL server at ${host}...`);
    const connection = await mysql.createConnection({ host, user, password });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`✅ Database "${dbName}" created or already exists.`);
    await connection.end();

    // 2. Connect Sequelize & load models
    console.log(`[2/4] Connecting Sequelize & loading models...`);
    const { sequelize } = require('./config/db');
    const User = require('./models/User');
    const BidRequest = require('./models/BidRequest');
    const Bid = require('./models/Bid');
    const WalletTransaction = require('./models/WalletTransaction');

    await sequelize.authenticate();
    console.log(`✅ Sequelize connected to "${dbName}".`);

    // 3. Sync all tables
    console.log(`[3/4] Synchronizing tables...`);
    await sequelize.sync({ alter: true });
    console.log(`✅ All tables synced successfully: Users, BidRequests, Bids, WalletTransactions.`);

    // 4. Seed default accounts
    console.log(`[4/4] Seeding default credentials...`);
    const defaultAccounts = [
      {
        name: 'Admin User',
        email: 'admin@rentza.com',
        password: '1234',
        role: 'Admin',
        status: 'Active',
        walletBalance: 5000.00
      },
      {
        name: 'Regular Customer',
        email: 'user@rentza.com',
        password: '1234',
        role: 'Customer',
        status: 'Active',
        walletBalance: 2500.00,
        cashbackEnabled: true
      },
      {
        name: 'Vendor Partner',
        email: 'vendor2@gmail.com',
        password: '1234',
        role: 'Vendor',
        status: 'Active',
        karmaScore: 98
      }
    ];

    for (const acc of defaultAccounts) {
      const existing = await User.findOne({ where: { email: acc.email } });
      if (!existing) {
        await User.create(acc);
        console.log(`  ➕ Created: ${acc.email} | Role: ${acc.role} | Password: ${acc.password}`);
      } else {
        console.log(`  ℹ️  Exists:  ${acc.email} | Role: ${existing.role}`);
      }
    }

    console.log(`\n🎉 Database initialization completed successfully!\n`);
    process.exit(0);
  } catch (error) {
    console.error(`\n❌ Initialization error:`, error);
    process.exit(1);
  }
}

initializeDatabase();
