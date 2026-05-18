const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const agentOnly = (req, res, next) => {
  if (req.user?.role !== 'agent' && req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Only agents can access this resource' });
  }
  next();
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Only admins can access this resource' });
  }
  next();
};

module.exports = { auth, agentOnly, adminOnly };
