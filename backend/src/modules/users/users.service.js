const prisma = require('../../config/db');

const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });
  if (!user) {
    const err = new Error('User not found.');
    err.statusCode = 404;
    throw err;
  }
  return user;
};

const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      _count: { select: { rituals: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
};

const updateUserRole = async (userId, role) => {
  const validRoles = ['USER', 'ADMIN'];
  if (!validRoles.includes(role)) {
    const err = new Error('Invalid role. Must be USER or ADMIN.');
    err.statusCode = 400;
    throw err;
  }
  return prisma.user.update({
    where: { id: userId },
    data: { role },
    select: { id: true, name: true, email: true, role: true },
  });
};

module.exports = { getProfile, getAllUsers, updateUserRole };
