const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  // Get token from the frontend header
  const authHeader = req.header('Authorization');
  if (!authHeader) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    // Verify the token
    const token = authHeader.split(' ')[1]; // Splits "Bearer <token>"
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach the user ID to the request
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};