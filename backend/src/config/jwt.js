module.exports = {
  accessTokenSecret: process.env.JWT_ACCESS_SECRET || 'sentriq-access-dev',
  refreshTokenSecret: process.env.JWT_REFRESH_SECRET || 'sentriq-refresh-dev',
  accessTokenExpiry: '15m',
  refreshTokenExpiry: '7d',
};
