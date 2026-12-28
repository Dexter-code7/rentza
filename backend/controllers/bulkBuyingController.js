const BulkBuyingInterest = require('../models/BulkBuyingInterest');
const Property = require('../models/Property');
const User = require('../models/User');

exports.expressInterest = async (req, res) => {
  try {
    const {
      propertyId,
      propertyTitle,
      propertyLocation,
      propertyCity,
      userId,
      userName,
      userEmail,
      userPhone,
      unitsInterested = 1,
      budgetBracket,
      financingMode,
      targetTimeline,
      notes
    } = req.body;

    if (!propertyId || !userName || !userEmail || !userPhone) {
      return res.status(400).json({ error: 'Property ID, name, email, and phone number are required.' });
    }

    const newInterest = await BulkBuyingInterest.create({
      propertyId,
      propertyTitle: propertyTitle || 'Prime Residential Property',
      propertyLocation: propertyLocation || '',
      propertyCity: propertyCity || 'Mumbai / Pune',
      userId: userId || null,
      userName,
      userEmail,
      userPhone,
      unitsInterested: parseInt(unitsInterested, 10) || 1,
      budgetBracket: budgetBracket || 'Standard Allocation',
      financingMode: financingMode || 'Pre-Approved Home Loan',
      targetTimeline: targetTimeline || '1 - 3 Months',
      notes: notes || '',
      status: 'Pending Review'
    });

    res.status(201).json({
      message: 'Bulk buying interest successfully registered',
      interest: newInterest
    });
  } catch (error) {
    console.error('Error expressing bulk buying interest:', error);
    res.status(500).json({ error: 'Failed to record bulk buying interest', details: error.message });
  }
};

exports.getAdminSummary = async (req, res) => {
  try {
    const allInterests = await BulkBuyingInterest.findAll({
      order: [['createdAt', 'DESC']]
    });

    // Also fetch all properties from database
    const properties = await Property.findAll();

    // Group interests by propertyId
    const propertyMap = {};
    properties.forEach(p => {
      propertyMap[p.id] = {
        property: p,
        totalInterestedUsers: 0,
        totalUnitsRequested: 0,
        targetUnits: p.bulkTargetUnits || 10,
        discountPercentage: p.bulkBuyingDiscount || 18,
        estimatedWholesalePrice: p.bulkEstimatedPrice || (Number(p.monthlyRent) * 160),
        interests: []
      };
    });

    allInterests.forEach(item => {
      if (!propertyMap[item.propertyId]) {
        propertyMap[item.propertyId] = {
          property: {
            id: item.propertyId,
            title: item.propertyTitle,
            location: item.propertyLocation,
            city: item.propertyCity,
            bulkTargetUnits: 10,
            bulkBuyingDiscount: 18,
          },
          totalInterestedUsers: 0,
          totalUnitsRequested: 0,
          targetUnits: 10,
          discountPercentage: 18,
          interests: []
        };
      }

      propertyMap[item.propertyId].totalInterestedUsers += 1;
      propertyMap[item.propertyId].totalUnitsRequested += (item.unitsInterested || 1);
      propertyMap[item.propertyId].interests.push(item);
    });

    const summaryList = Object.values(propertyMap);

    const totalDeals = summaryList.filter(s => s.totalInterestedUsers > 0).length;
    const totalBuyers = allInterests.length;
    const totalUnits = allInterests.reduce((acc, curr) => acc + (curr.unitsInterested || 1), 0);

    res.json({
      stats: {
        totalActiveSyndicates: totalDeals,
        totalInterestedBuyers: totalBuyers,
        totalUnitsRequested: totalUnits,
        averageDiscount: '18.5%'
      },
      syndicates: summaryList,
      allInterests
    });
  } catch (error) {
    console.error('Error fetching bulk buying admin summary:', error);
    res.status(500).json({ error: 'Failed to fetch bulk buying summary', details: error.message });
  }
};

exports.getInterestsByProperty = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const interests = await BulkBuyingInterest.findAll({
      where: { propertyId },
      order: [['createdAt', 'DESC']]
    });
    res.json(interests);
  } catch (error) {
    console.error('Error fetching property bulk interests:', error);
    res.status(500).json({ error: 'Failed to fetch property bulk interests' });
  }
};

exports.getAllInterests = async (req, res) => {
  try {
    const interests = await BulkBuyingInterest.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(interests);
  } catch (error) {
    console.error('Error fetching all bulk interests:', error);
    res.status(500).json({ error: 'Failed to fetch bulk interests' });
  }
};

exports.updateInterestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    const interest = await BulkBuyingInterest.findByPk(id);
    if (!interest) {
      return res.status(400).json({ error: 'Bulk buying interest record not found' });
    }

    if (status) interest.status = status;
    if (adminNotes !== undefined) interest.adminNotes = adminNotes;

    await interest.save();
    res.json({ message: 'Status updated successfully', interest });
  } catch (error) {
    console.error('Error updating bulk buying status:', error);
    res.status(500).json({ error: 'Failed to update interest status' });
  }
};

exports.getUserInterests = async (req, res) => {
  try {
    const { userId } = req.params;
    const { email } = req.query;

    const whereClause = {};
    if (userId && !isNaN(userId)) {
      whereClause.userId = parseInt(userId, 10);
    } else if (email) {
      whereClause.userEmail = email;
    } else {
      return res.status(400).json({ error: 'User ID or email is required' });
    }

    const interests = await BulkBuyingInterest.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });

    res.json(interests);
  } catch (error) {
    console.error('Error fetching user bulk buying interests:', error);
    res.status(500).json({ error: 'Failed to fetch user bulk interests' });
  }
};

