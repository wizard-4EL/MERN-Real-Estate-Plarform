const express = require('express');
const Property = require('../models/Property');
const { auth, agentOnly } = require('../middleware/auth');

const router = express.Router();

// Get all properties with optional filters
router.get('/', async (req, res) => {
  try {
    const {
      type,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      city,
      status,
      featured,
      search,
      page = 1,
      limit = 12,
      sortBy = '-createdAt',
    } = req.query;

    const filter = {};

    if (type) filter.type = type;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice, 10);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice, 10);
    }
    if (bedrooms) filter.bedrooms = { $gte: parseInt(bedrooms, 10) };
    if (bathrooms) filter.bathrooms = { $gte: parseInt(bathrooms, 10) };
    if (city) filter['address.city'] = new RegExp(city, 'i');
    if (status) filter.status = status;
    if (featured === 'true') filter.featured = true;

    let query = Property.find(filter).populate('agent', 'name phone email avatar');

    if (search) {
      query = Property.find(
        { $text: { $search: search } },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .populate('agent', 'name phone email avatar');
    }

    query.sort(sortBy);
    query.skip((page - 1) * limit).limit(parseInt(limit, 10));

    const [properties, total] = await Promise.all([
      query,
      search
        ? Property.countDocuments({ $text: { $search: search } })
        : Property.countDocuments(filter),
    ]);

    res.json({
      properties,
      pagination: {
        total,
        page: parseInt(page, 10),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get nearby properties by location
router.get('/nearby/:longitude/:latitude', async (req, res) => {
  try {
    const { longitude, latitude } = req.params;
    const radius = parseInt(req.query.radius || '10000', 10);

    const properties = await Property.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(longitude, 10), parseFloat(latitude, 10)] },
          $maxDistance: radius,
        },
      },
    }).populate('agent', 'name phone email avatar');

    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a single property
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('agent', 'name phone email avatar bio')
      .populate('reviews.user', 'name avatar');

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new property (agent only)
router.post('/', auth, agentOnly, async (req, res) => {
  try {
    const {
      title,
      description,
      type,
      price,
      bedrooms,
      bathrooms,
      area,
      address,
      images,
      amenities,
    } = req.body;

    if (!address || address.latitude === undefined || address.longitude === undefined) {
      return res.status(400).json({ message: 'Valid address coordinates are required' });
    }

    const property = new Property({
      title,
      description,
      type,
      price,
      bedrooms,
      bathrooms,
      area,
      address,
      images,
      amenities,
      agent: req.user.id,
      location: {
        type: 'Point',
        coordinates: [parseFloat(address.longitude, 10), parseFloat(address.latitude, 10)],
      },
    });

    await property.save();
    await property.populate('agent', 'name phone email avatar');

    res.status(201).json({ message: 'Property created successfully', property });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update property (agent only)
router.put('/:id', auth, agentOnly, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.agent.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this property' });
    }

    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ message: 'Property updated successfully', property: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete property (agent only)
router.delete('/:id', auth, agentOnly, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.agent.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this property' });
    }

    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: 'Property deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get nearby properties by location
router.get('/nearby/:longitude/:latitude', async (req, res) => {
  try {
    const { longitude, latitude } = req.params;
    const radius = parseInt(req.query.radius || '10000', 10);

    const properties = await Property.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(longitude, 10), parseFloat(latitude, 10)] },
          $maxDistance: radius,
        },
      },
    }).populate('agent', 'name phone email avatar');

    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
