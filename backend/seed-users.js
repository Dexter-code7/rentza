const { sequelize } = require('./config/db');
const User = require('./models/User');

async function seedUsers() {
  try {
    await sequelize.authenticate();

    // Check if admin exists
    const adminExists = await User.findOne({ where: { email: 'admin@rentza.com' } });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@rentza.com',
        password: '1234',
        role: 'Admin'
      });
      console.log('Admin user created: admin@rentza.com / 1234');
    } else {
      console.log('Admin user already exists.');
    }

    // Check if user exists
    const userExists = await User.findOne({ where: { email: 'user@rentza.com' } });
    if (!userExists) {
      await User.create({
        name: 'Regular User',
        email: 'user@rentza.com',
        password: '1234',
        role: 'Customer'
      });
      console.log('Regular user created: user@rentza.com / 1234');
    } else {
      console.log('Regular user already exists.');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
}

seedUsers();
