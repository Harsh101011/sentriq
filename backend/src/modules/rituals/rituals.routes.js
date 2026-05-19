const { Router } = require('express');
const { getRituals, getRitualById, createRitual, updateRitual, deleteRitual } = require('./rituals.controller');
const { authenticate } = require('../../middleware/auth');
const { validate } = require('../../middleware/validate');
const { createRitualSchema, updateRitualSchema } = require('../../validators/ritual.validator');

const router = Router();

// All ritual routes require authentication
router.use(authenticate);

/**
 * @swagger
 * /api/v1/rituals:
 *   get:
 *     summary: List rituals (own for users, all for admins)
 *     tags: [Rituals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [mindfulness, movement, breathwork, journaling, nature, rest, creativity, connection]
 *       - in: query
 *         name: completed
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: Paginated rituals list
 */
router.get('/', getRituals);

/**
 * @swagger
 * /api/v1/rituals/{id}:
 *   get:
 *     summary: Get a single ritual by ID
 *     tags: [Rituals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ritual details
 *       403:
 *         description: Access denied
 *       404:
 *         description: Not found
 */
router.get('/:id', getRitualById);

/**
 * @swagger
 * /api/v1/rituals:
 *   post:
 *     summary: Create a new ritual
 *     tags: [Rituals]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *                 example: Morning breathwork
 *               description:
 *                 type: string
 *                 example: 4-7-8 breathing for calm focus
 *               duration:
 *                 type: integer
 *                 example: 10
 *               category:
 *                 type: string
 *                 enum: [mindfulness, movement, breathwork, journaling, nature, rest, creativity, connection]
 *               completed:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Ritual created
 *       422:
 *         description: Validation error
 */
router.post('/', validate(createRitualSchema), createRitual);

/**
 * @swagger
 * /api/v1/rituals/{id}:
 *   put:
 *     summary: Update a ritual
 *     tags: [Rituals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Ritual'
 *     responses:
 *       200:
 *         description: Ritual updated
 *       403:
 *         description: Access denied
 *       404:
 *         description: Not found
 */
router.put('/:id', validate(updateRitualSchema), updateRitual);

/**
 * @swagger
 * /api/v1/rituals/{id}:
 *   delete:
 *     summary: Delete a ritual
 *     tags: [Rituals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ritual deleted
 *       403:
 *         description: Access denied
 *       404:
 *         description: Not found
 */
router.delete('/:id', deleteRitual);

module.exports = router;
