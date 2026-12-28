const { sequelize } = require('./config/db');
const Bid = require('./models/Bid');
const BidRequest = require('./models/BidRequest');
const User = require('./models/User');

async function test() {
  try {
    const bids = await Bid.findAll({ include: ['vendor', 'bidRequest'] });
    console.log(JSON.stringify(bids, null, 2));
  } catch (e) {
    console.error(e);
  } finally {
    process.exit(0);
  }
}
test();
