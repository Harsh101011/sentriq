const jwt = require('jsonwebtoken');
const { accessTokenSecret, refreshTokenSecret, accessTokenExpiry, refreshTokenExpiry } = require('../config/jwt');

const generateAccessToken = (payload) =>
  jwt.sign(payload, accessTokenSecret, { expiresIn: accessTokenExpiry });

const generateRefreshToken = (payload) =>
  jwt.sign(payload, refreshTokenSecret, { expiresIn: refreshTokenExpiry });

const verifyAccessToken = (token) => jwt.verify(token, accessTokenSecret);

const verifyRefreshToken = (token) => jwt.verify(token, refreshTokenSecret);

module.exports = { generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken };
