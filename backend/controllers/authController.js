const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret_rentza_2026', {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      // By default new signups are 'Visitor'
    });

    if (user) {
      res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user.id, user.role),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Auto-seed required users if they don't exist
    if (email === 'admin@rentza.com' || email === 'user@rentza.com' || email === 'vendor2@gmail.com') {
      const exists = await User.findOne({ where: { email } });
      if (!exists) {
        let role = 'Customer';
        let name = 'User';
        if (email === 'admin@rentza.com') { role = 'Admin'; name = 'Admin'; }
        if (email === 'vendor2@gmail.com') { role = 'Vendor'; name = 'Vendor Two'; }
        await User.create({
          name,
          email,
          password: '1234',
          role
        });
      }
    }

    const user = await User.findOne({ where: { email } });

    if (user && (await user.validPassword(password))) {
      if (user.status === 'Inactive') {
        return res.status(401).json({ message: 'Account is inactive. Please contact support.' });
      }

      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user.id, user.role),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
};
