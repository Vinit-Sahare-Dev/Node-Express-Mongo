// Authentication middleware (placeholder for JWT)
const protect = async (req, res, next) => {
  // Add JWT verification logic here later
  console.log('Auth middleware - add JWT logic here');
  next();
};

module.exports = { protect };