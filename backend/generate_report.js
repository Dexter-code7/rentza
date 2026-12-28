const fs = require('fs');
const { sequelize } = require('./config/db');
const User = require('./models/User');
const Bid = require('./models/Bid');
const BidRequest = require('./models/BidRequest');

async function generateReport() {
  try {
    await sequelize.authenticate();
    const users = await User.findAll({ attributes: ['id', 'name', 'email', 'role'] });
    const bids = await Bid.findAll({ include: [{ model: User, as: 'vendor' }, { model: BidRequest, as: 'bidRequest' }] });

    let md = `# Database Report\n\n## Users\n`;
    users.forEach(u => {
      md += `- ID: ${u.id} | Name: ${u.name} | Email: ${u.email} | Role: ${u.role}\n`;
    });

    md += `\n## Bids\n`;
    bids.forEach(b => {
      md += `- Bid ID: ${b.id} | Request: ${b.bidRequest?.title} | Vendor: ${b.vendor?.name} (ID: ${b.vendorId}) | Amount: ₹${b.bidAmount}\n`;
    });

    fs.writeFileSync('report.md', md);
    console.log("Report generated at report.md");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

generateReport();
