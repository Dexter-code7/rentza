const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

const Bid = sequelize.define('Bid', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  bidRequestId: DataTypes.INTEGER,
  vendorId: DataTypes.INTEGER,
  bidAmount: DataTypes.DECIMAL,
  status: DataTypes.STRING
}, { timestamps: false });

const run = async () => {
  const bids = await Bid.findAll();
  console.log(JSON.stringify(bids, null, 2));
};

run();
