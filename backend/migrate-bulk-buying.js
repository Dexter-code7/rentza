const { sequelize } = require('./config/db');
const Property = require('./models/Property');
const BulkBuyingInterest = require('./models/BulkBuyingInterest');

async function migrate() {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connection established.');

    // Add columns to Properties if not present
    const [cols] = await sequelize.query("SHOW COLUMNS FROM Properties LIKE 'bulkBuyingEnabled'");
    if (cols.length === 0) {
      console.log('Adding bulk buying columns to Properties table...');
      await sequelize.query('ALTER TABLE Properties ADD COLUMN bulkBuyingEnabled BOOLEAN DEFAULT true');
      await sequelize.query('ALTER TABLE Properties ADD COLUMN bulkBuyingDiscount DECIMAL(5,2) DEFAULT 18.00');
      await sequelize.query('ALTER TABLE Properties ADD COLUMN bulkTargetUnits INT DEFAULT 10');
      await sequelize.query('ALTER TABLE Properties ADD COLUMN bulkEstimatedPrice DECIMAL(12,2) NULL');
      console.log('✓ Properties table columns added successfully.');
    } else {
      console.log('✓ Properties table already has bulk buying columns.');
    }

    // Sync BulkBuyingInterest model
    await BulkBuyingInterest.sync({ alter: true });
    console.log('✓ BulkBuyingInterest table synced successfully.');

    // Seed realistic initial bulk buying interests if table has fewer than 5 rows
    const count = await BulkBuyingInterest.count();
    if (count === 0) {
      console.log('Seeding initial investor bulk buying interests...');
      const sampleInterests = [
        {
          propertyId: 'PROP-MUM-101',
          propertyTitle: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
          propertyLocation: 'Worli Sea Face, Mumbai',
          propertyCity: 'Mumbai',
          userId: 2,
          userName: 'Aditya Birla Capital HNI Desk',
          userEmail: 'corporate@abcapital.in',
          userPhone: '+91 98204 88771',
          unitsInterested: 3,
          budgetBracket: '₹2.5 Cr - ₹4.0 Cr',
          financingMode: 'Self-Funded / Corporate Treasury',
          targetTimeline: 'Immediate / Within 30 Days',
          notes: 'Interested in locking 3 upper-floor penthouse units in bulk at 18% group discount for executive leadership stay.',
          status: 'Group Assembled',
          adminNotes: 'High-priority enterprise syndicate. Developer meeting scheduled at Worli site office.'
        },
        {
          propertyId: 'PROP-MUM-101',
          propertyTitle: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
          propertyLocation: 'Worli Sea Face, Mumbai',
          propertyCity: 'Mumbai',
          userId: 3,
          userName: 'Priya Singhal (Grand Events)',
          userEmail: 'priya.singhal@grandevents.in',
          userPhone: '+91 98199 55667',
          unitsInterested: 1,
          budgetBracket: '₹2.0 Cr - ₹2.8 Cr',
          financingMode: 'Pre-Approved Home Loan (HDFC Bank)',
          targetTimeline: '1 - 3 Months',
          notes: 'Joining the Worli group pool to secure wholesale unit pricing.',
          status: 'Contacted',
          adminNotes: 'Sanction letter verified. Ready to sign LOI once 5 units milestone is met.'
        },
        {
          propertyId: 'PROP-MUM-101',
          propertyTitle: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
          propertyLocation: 'Worli Sea Face, Mumbai',
          propertyCity: 'Mumbai',
          userId: 4,
          userName: 'Rohan Mehra',
          userEmail: 'rohan.mehra@gmail.com',
          userPhone: '+91 98200 44321',
          unitsInterested: 2,
          budgetBracket: '₹2.5 Cr+',
          financingMode: '50% Loan + 50% Equity',
          targetTimeline: '1 - 3 Months',
          notes: 'Interested for family long-term residence and investment.',
          status: 'Pending Review',
          adminNotes: 'Initial screening passed.'
        },
        {
          propertyId: 'PROP-PUN-102',
          propertyTitle: 'The Forest Enclave - 3 BHK Garden Villa',
          propertyLocation: 'Koregaon Park Annexe, Pune',
          propertyCity: 'Pune',
          userId: 2,
          userName: 'Poonawalla Stables Syndicate',
          userEmail: 'events@poonawallastud.com',
          userPhone: '+91 98901 22334',
          unitsInterested: 4,
          budgetBracket: '₹1.5 Cr - ₹2.2 Cr',
          financingMode: 'All Cash / Treasury',
          targetTimeline: 'Within 60 Days',
          notes: 'Seeking cluster allocation in Koregaon Park Annexe for hospitality and visiting trainers.',
          status: 'LOI Signed',
          adminNotes: 'Builder agreed on 20% tranche discount for 4 villas.'
        },
        {
          propertyId: 'PROP-PUN-102',
          propertyTitle: 'The Forest Enclave - 3 BHK Garden Villa',
          propertyLocation: 'Koregaon Park Annexe, Pune',
          propertyCity: 'Pune',
          userId: 5,
          userName: 'Dr. Sameer Kulkarni',
          userEmail: 'dr.kulkarni@rubyhall.com',
          userPhone: '+91 98224 77665',
          unitsInterested: 1,
          budgetBracket: '₹1.5 Cr - ₹2.0 Cr',
          financingMode: 'Pre-Approved Home Loan (SBI)',
          targetTimeline: '1 - 3 Months',
          notes: 'Looking for peaceful garden villa unit with 2 car parks.',
          status: 'Contacted',
          adminNotes: 'Invited to developer site presentation this Saturday.'
        },
        {
          propertyId: 'PROP-PUN-104',
          propertyTitle: 'TechZone Executive Co-Living Suite',
          propertyLocation: 'Hinjawadi Phase 1, Pune',
          propertyCity: 'Pune',
          userId: 6,
          userName: 'Tata Consultancy Services Facility Ops',
          userEmail: 'procurement@tcs.com',
          userPhone: '+91 98220 11998',
          unitsInterested: 6,
          budgetBracket: '₹40L - ₹55L per unit',
          financingMode: 'Corporate Lease & Buyback',
          targetTimeline: 'Immediate',
          notes: 'Bulk corporate allocation for guest faculty and visiting consultants.',
          status: 'Group Assembled',
          adminNotes: 'Term sheet under review by legal counsel.'
        }
      ];

      await BulkBuyingInterest.bulkCreate(sampleInterests);
      console.log(`✓ Seeded ${sampleInterests.length} initial bulk buying interest records.`);
    }

    console.log('✓ Migration and seeding completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

migrate();

