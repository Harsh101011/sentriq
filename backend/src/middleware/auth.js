const { verifyAccessToken } = require('../utils/token');
const { error } = require('../utils/response');

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return error(res, 'Authentication required. Please provide a valid Bearer token.', 401);
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return error(res, 'Access token has expired. Please refresh your token.', 401);
    }
    return error(res, 'Invalid access token.', 401);
  }
};

module.exports = { authenticate };
