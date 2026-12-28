const BidRequest = require('../models/BidRequest');
const Bid = require('../models/Bid');
const User = require('../models/User');

// --- Admin Endpoints ---

// Create a new Bid Request
const createBidRequest = async (req, res) => {
  try {
    const { title, description, location, maxCost, eventDate } = req.body;
    const bidRequest = await BidRequest.create({
      title,
      description,
      location,
      maxCost,
      eventDate
    });
    res.status(201).json(bidRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all Bid Requests with their bids
const getAllBidRequests = async (req, res) => {
  try {
    const bidRequests = await BidRequest.findAll({
      include: [
        {
          model: Bid,
          as: 'bids',
          include: [{ model: User, as: 'vendor', attributes: ['id', 'name', 'email'] }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(bidRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Accept a bid
const acceptBid = async (req, res) => {
  try {
    const { bidId } = req.params;
    const bid = await Bid.findByPk(bidId, { include: ['bidRequest'] });

    if (!bid) return res.status(404).json({ message: 'Bid not found' });
    if (bid.bidRequest.status !== 'Open') return res.status(400).json({ message: 'Bid request is not open' });

    // Mark this bid as accepted
    bid.status = 'Accepted';
    await bid.save();

    // Mark all other bids for this request as rejected
    await Bid.update(
      { status: 'Rejected' },
      { where: { bidRequestId: bid.bidRequestId, id: { [require('sequelize').Op.ne]: bid.id } } }
    );

    // Close the bid request
    bid.bidRequest.status = 'Awarded';
    await bid.bidRequest.save();

    res.json({ message: 'Bid accepted successfully', bid });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Vendor Endpoints ---

// Get all Open Bid Requests (for vendors to browse)
const getOpenBidRequests = async (req, res) => {
  try {
    const openRequests = await BidRequest.findAll({
      where: { status: 'Open' },
      include: [{ 
        model: Bid, 
        as: 'bids',
        attributes: ['id', 'bidAmount', 'createdAt', 'vendorId'] // include vendorId for chat-style ownership logic
      }],
      order: [['createdAt', 'DESC']]
    });
    res.json(openRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Submit a new bid
const submitBid = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { vendorId, bidAmount, proposal } = req.body;

    const bidRequest = await BidRequest.findByPk(requestId);
    if (!bidRequest || bidRequest.status !== 'Open') {
      return res.status(400).json({ message: 'Invalid or closed bid request' });
    }

    const vendorExists = await User.findByPk(vendorId);
    if (!vendorExists) {
      return res.status(401).json({ message: 'Your session is invalid or user not found. Please log out and log back in.' });
    }

    const newBid = await Bid.create({
      bidRequestId: requestId,
      vendorId,
      bidAmount,
      proposal
    });

    res.status(201).json(newBid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a specific vendor's bids
const getVendorBids = async (req, res) => {
  try {
    const { vendorId } = req.params;
    if (vendorId === 'undefined') {
      return res.json([]);
    }
    const bids = await Bid.findAll({
      where: { vendorId },
      include: [{ model: BidRequest, as: 'bidRequest' }],
      order: [['createdAt', 'DESC']]
    });
    res.json(bids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a Bid Request
const deleteBidRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const bidRequest = await BidRequest.findByPk(requestId);
    if (!bidRequest) {
      return res.status(404).json({ message: 'Bid request not found' });
    }
    
    await bidRequest.destroy();
    res.json({ message: 'Bid request deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBidRequest,
  getAllBidRequests,
  acceptBid,
  getOpenBidRequests,
  submitBid,
  getVendorBids,
  deleteBidRequest
};
