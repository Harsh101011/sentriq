const prisma = require('../../config/db');

const getRituals = async (userId, role, { category, completed, page = 1, limit = 20 }) => {
  const where = {};
  // Admins can see all; users see only their own
  if (role !== 'ADMIN') where.userId = userId;
  if (category) where.category = category;
  if (completed !== undefined) where.completed = completed === 'true' || completed === true;

  const skip = (page - 1) * limit;
  const [rituals, total] = await Promise.all([
    prisma.ritual.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
      include: { user: { select: { id: true, name: true } } },
    }),
    prisma.ritual.count({ where }),
  ]);

  return { rituals, total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) };
};

const getRitualById = async (id, userId, role) => {
  const ritual = await prisma.ritual.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true } } },
  });
  if (!ritual) {
    const err = new Error('Ritual not found.');
    err.statusCode = 404;
    throw err;
  }
  if (role !== 'ADMIN' && ritual.userId !== userId) {
    const err = new Error('Access denied.');
    err.statusCode = 403;
    throw err;
  }
  return ritual;
};

const createRitual = async (userId, data) => {
  return prisma.ritual.create({
    data: { ...data, userId },
    include: { user: { select: { id: true, name: true } } },
  });
};

const updateRitual = async (id, userId, role, data) => {
  await getRitualById(id, userId, role); // ownership check
  return prisma.ritual.update({
    where: { id },
    data,
    include: { user: { select: { id: true, name: true } } },
  });
};

const deleteRitual = async (id, userId, role) => {
  await getRitualById(id, userId, role); // ownership check
  await prisma.ritual.delete({ where: { id } });
};

module.exports = { getRituals, getRitualById, createRitual, updateRitual, deleteRitual };
