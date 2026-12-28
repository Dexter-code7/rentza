const mysql = require('mysql2/promise');

async function createDB() {
  try {
    const connection = await mysql.createConnection({
      host: '127.0.0.1',
      user: 'root',
      password: ''
    });
    await connection.query("CREATE DATABASE IF NOT EXISTS rentza_db;");
    console.log("Database created or already exists.");
    process.exit(0);
  } catch (error) {
    console.error("Error creating database:", error);
    process.exit(1);
  }
}

createDB();
