const usersService = require('./users.service');
const { success } = require('../../utils/response');

const getProfile = async (req, res, next) => {
  try {
    const user = await usersService.getProfile(req.user.id);
    return success(res, { user }, 'Profile retrieved.');
  } catch (err) { next(err); }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await usersService.getAllUsers();
    return success(res, { users, count: users.length }, 'Users retrieved.');
  } catch (err) { next(err); }
};

const updateUserRole = async (req, res, next) => {
  try {
    const user = await usersService.updateUserRole(req.params.id, req.body.role);
    return success(res, { user }, 'User role updated.');
  } catch (err) { next(err); }
};

module.exports = { getProfile, getAllUsers, updateUserRole };
