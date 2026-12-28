const Wishlist = require('../models/Wishlist');

const getWishlist = async (req, res) => {
  try {
    const { userId } = req.params;
    const items = await Wishlist.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching wishlist', error: error.message });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { userId } = req.params;
    const { itemId, itemType, title, price, image, category, location } = req.body;

    // Check if exists
    const existing = await Wishlist.findOne({ where: { userId, itemId } });
    if (existing) {
      return res.json({ message: 'Item already in wishlist', item: existing });
    }

    const item = await Wishlist.create({
      userId,
      itemId,
      itemType: itemType || 'property',
      title,
      price,
      image,
      category,
      location
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Error adding to wishlist', error: error.message });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { userId, itemId } = req.params;
    await Wishlist.destroy({
      where: { userId, itemId }
    });
    res.json({ message: 'Removed from wishlist' });
  } catch (error) {
    res.status(500).json({ message: 'Error removing from wishlist', error: error.message });
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
};

