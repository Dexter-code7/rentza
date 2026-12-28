const { sequelize } = require('./config/db');
const Bid = require('./models/Bid');
const BidRequest = require('./models/BidRequest');

async function resetBids() {
  try {
    await sequelize.authenticate();
    console.log('Database connected. Resetting bids...');
    
    // Delete all bids
    await Bid.destroy({ where: {}, truncate: true });
    console.log('All bids deleted.');

    // Reset all bid requests to 'Open'
    await BidRequest.update({ status: 'Open' }, { where: {} });
    console.log('All bid requests reset to Open.');

    process.exit(0);
  } catch (error) {
    console.error('Error resetting bids:', error);
    process.exit(1);
  }
}

resetBids();
