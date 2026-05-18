const express = require('express');
const User = require('../models/User');
const SavedProperty = require('../models/SavedProperty');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all saved properties for current user
router.get('/saved', auth, async (req, res) => {
  try {
    const saved = await SavedProperty.find({ user: req.user.id })
      .populate('property')
      .sort('-createdAt');

    res.json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save a property
router.post('/saved/:propertyId', auth, async (req, res) => {
  try {
    const { notes } = req.body;

    let saved = await SavedProperty.findOne({
      user: req.user.id,
      property: req.params.propertyId
    });

    if (saved) {
      return res.status(400).json({ message: 'Property already saved' });
    }

    saved = new SavedProperty({
      user: req.user.id,
      property: req.params.propertyId,
      notes
    });

    await saved.save();
    await saved.populate('property');

    res.status(201).json({ message: 'Property saved successfully', saved });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Remove saved property
router.delete('/saved/:propertyId', auth, async (req, res) => {
  try {
    await SavedProperty.findOneAndDelete({
      user: req.user.id,
      property: req.params.propertyId
    });

    res.json({ message: 'Property removed from saved' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user profile
router.get('/profile/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .populate('savedProperties');

    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update user profile (only own profile)
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, phone, avatar, bio } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, avatar, bio },
      { new: true, runValidators: true }
    );

    res.json({ message: 'Profile updated successfully', user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
