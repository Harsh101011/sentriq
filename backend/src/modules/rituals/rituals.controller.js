const ritualsService = require('./rituals.service');
const { success } = require('../../utils/response');

const getRituals = async (req, res, next) => {
  try {
    const result = await ritualsService.getRituals(req.user.id, req.user.role, req.query);
    return success(res, result, 'Rituals retrieved.');
  } catch (err) { next(err); }
};

const getRitualById = async (req, res, next) => {
  try {
    const ritual = await ritualsService.getRitualById(req.params.id, req.user.id, req.user.role);
    return success(res, { ritual }, 'Ritual retrieved.');
  } catch (err) { next(err); }
};

const createRitual = async (req, res, next) => {
  try {
    const ritual = await ritualsService.createRitual(req.user.id, req.body);
    return success(res, { ritual }, 'Ritual created.', 201);
  } catch (err) { next(err); }
};

const updateRitual = async (req, res, next) => {
  try {
    const ritual = await ritualsService.updateRitual(req.params.id, req.user.id, req.user.role, req.body);
    return success(res, { ritual }, 'Ritual updated.');
  } catch (err) { next(err); }
};

const deleteRitual = async (req, res, next) => {
  try {
    await ritualsService.deleteRitual(req.params.id, req.user.id, req.user.role);
    return success(res, null, 'Ritual deleted.');
  } catch (err) { next(err); }
};

module.exports = { getRituals, getRitualById, createRitual, updateRitual, deleteRitual };
