const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');

const dbPort = Number(process.env.DB_PORT || 3306);
const useSsl = String(process.env.DB_SSL || '').toLowerCase() === 'true';
const sslConfig = useSsl ? { rejectUnauthorized: false } : undefined;

const sequelize = new Sequelize(
  process.env.DB_NAME || 'rentza_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: dbPort,
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: false,
    dialectOptions: useSsl ? { ssl: sslConfig } : {},
  }
);

// We export a helper to initialize the DB and test connection
async function initializeDB() {
  try {
    // Attempt to create DB if it doesn't exist (managed cloud DBs may already pre-create it)
    let connection;
    try {
      connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        port: dbPort,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '',
        ...(useSsl ? { ssl: sslConfig } : {}),
      });
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'rentza_db'}\`;`);
    } catch (createErr) {
      console.warn('Skipping CREATE DATABASE (using pre-provisioned DB):', createErr.message);
    } finally {
      if (connection) await connection.end().catch(() => {});
    }

    // Test sequelize connection
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error;
  }
}

module.exports = { sequelize, initializeDB };
