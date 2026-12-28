const { sequelize } = require('./config/db');

async function addKarmaColumn() {
  try {
    await sequelize.authenticate();
    await sequelize.query('ALTER TABLE Users ADD COLUMN karmaScore INT DEFAULT 100;');
    console.log('Added karmaScore column successfully');
  } catch (error) {
    if (error.message && error.message.includes('Duplicate column')) {
       console.log('Column already exists.');
    } else {
       console.error('Error altering table:', error);
    }
  }
  process.exit();
}

addKarmaColumn();
