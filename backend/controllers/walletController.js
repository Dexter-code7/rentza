const WalletTransaction = require('../models/WalletTransaction');
const User = require('../models/User');

const getTransactions = async (req, res) => {
  try {
    const transactions = await WalletTransaction.findAll({
      include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const issueCredit = async (req, res) => {
  const { userId, amount, description } = req.body;

  try {
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const txnId = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;

    const transaction = await WalletTransaction.create({
      id: txnId,
      userId,
      type: 'Credit',
      amount: parseFloat(amount),
      status: 'Available',
      description
    });

    user.walletBalance = parseFloat(user.walletBalance) + parseFloat(amount);
    await user.save();

    res.status(201).json({ transaction, walletBalance: user.walletBalance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserWallet = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findByPk(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const transactions = await WalletTransaction.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });

    res.json({
      walletBalance: user.walletBalance,
      transactions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTransactions, issueCredit, getUserWallet };
