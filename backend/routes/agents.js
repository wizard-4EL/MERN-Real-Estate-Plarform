const express = require('express');
const Agent = require('../models/Agent');
const User = require('../models/User');
const Property = require('../models/Property');
const { auth, agentOnly } = require('../middleware/auth');

const router = express.Router();

// Register as agent
router.post('/register', auth, async (req, res) => {
  try {
    const { licenseNumber, agency, specializations, yearsExperience } = req.body;

    let agent = await Agent.findOne({ user: req.user.id });
    if (agent) {
      return res.status(400).json({ message: 'You are already registered as an agent' });
    }

    agent = new Agent({
      user: req.user.id,
      licenseNumber,
      agency,
      specializations,
      yearsExperience
    });

    await agent.save();

    // Update user role
    await User.findByIdAndUpdate(req.user.id, { role: 'agent' });

    res.status(201).json({ message: 'Registered as agent successfully', agent });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get agent profile
router.get('/:id', async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id)
      .populate('user', 'name email phone avatar')
      .populate('properties');

    if (!agent) return res.status(404).json({ message: 'Agent not found' });

    res.json(agent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all agents
router.get('/', async (req, res) => {
  try {
    const agents = await Agent.find({ isApproved: true })
      .populate('user', 'name email phone avatar')
      .select('-licenseNumber')
      .limit(20);

    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get agent dashboard (authenticated agent only)
router.get('/dashboard/stats', auth, agentOnly, async (req, res) => {
  try {
    const agent = await Agent.findOne({ user: req.user.id });

    if (!agent) {
      return res.status(404).json({ message: 'Agent profile not found' });
    }

    const properties = await Property.find({ agent: req.user.id });
    const totalViews = properties.reduce((sum, p) => sum + p.views, 0);

    res.json({
      totalProperties: properties.length,
      totalPropertiesSold: agent.totalPropertiesSold,
      totalViews,
      avgRating: agent.avgRating,
      totalRatings: agent.totalRatings,
      properties
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update agent profile
router.put('/profile', auth, agentOnly, async (req, res) => {
  try {
    const { specializations, yearsExperience, bio, socialLinks } = req.body;

    const agent = await Agent.findOneAndUpdate(
      { user: req.user.id },
      { specializations, yearsExperience, socialLinks },
      { new: true, runValidators: true }
    ).populate('user');

    if (!agent) {
      return res.status(404).json({ message: 'Agent profile not found' });
    }

    res.json({ message: 'Agent profile updated', agent });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
