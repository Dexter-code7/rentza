const { sequelize } = require('./config/db');
const Bid = require('./models/Bid');
const User = require('./models/User');

async function checkBids() {
  await sequelize.authenticate();
  const bids = await Bid.findAll({ include: [{ model: User, as: 'vendor' }] });
  console.log("All Bids in DB:");
  bids.forEach(b => {
    console.log(`Bid ID: ${b.id}, Request ID: ${b.bidRequestId}, Vendor ID: ${b.vendorId}, Vendor Name: ${b.vendor?.name}, Amount: ${b.bidAmount}`);
  });
  
  const users = await User.findAll();
  console.log("\nAll Users in DB:");
  users.forEach(u => {
    console.log(`User ID: ${u.id}, Name: ${u.name}, Email: ${u.email}, Role: ${u.role}`);
  });
  process.exit(0);
}

checkBids();
