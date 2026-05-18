const jwt = require('jsonwebtoken');
const user = require('../models/user');

// Middleware to protect routes
const Protect = async (req, res, next) => {
  try {
    let token = req.headers.authorization;

    if (token && token.startsWith('Bearer ')) {
      token = token.split(' ')[1]; // Remove 'Bearer ' from the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await user.findById(decoded.id).select('-password'); // Attach user to request, excluding password
      next();
    } else {
      res.status(401).json({ message: 'Not authorized, no token' });
    }
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

//middleware for admin only access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.admin === true) {
    next();
  }
  else {
    res.status(403).json({ message: 'Forbidden, admin only access' });
  }
};

module.exports = { Protect, adminOnly };
