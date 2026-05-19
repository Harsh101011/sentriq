const authService = require('./auth.service');
const { success } = require('../../utils/response');

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const register = async (req, res, next) => {
  try {
    const { user, accessToken, refreshToken } = await authService.register(req.body);
    res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);
    return success(res, { user, accessToken }, 'Registration successful.', 201);
  } catch (err) { next(err); }
};

const login = async (req, res, next) => {
  try {
    const { user, accessToken, refreshToken } = await authService.login(req.body);
    res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);
    return success(res, { user, accessToken }, 'Login successful.');
  } catch (err) { next(err); }
};

const refresh = async (req, res, next) => {
  try {
    const { accessToken } = await authService.refresh(req.cookies.refreshToken);
    return success(res, { accessToken }, 'Token refreshed.');
  } catch (err) { next(err); }
};

const logout = async (req, res, next) => {
  try {
    await authService.logout(req.cookies.refreshToken);
    res.clearCookie('refreshToken', COOKIE_OPTIONS);
    return success(res, null, 'Logged out successfully.');
  } catch (err) { next(err); }
};

module.exports = { register, login, refresh, logout };
