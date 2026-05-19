const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminHash = await bcrypt.hash('admin1234!', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@sentriq.app' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@sentriq.app',
      passwordHash: adminHash,
      role: 'ADMIN',
    },
  });

  // Create demo user
  const userHash = await bcrypt.hash('demo1234!', 12);
  const user = await prisma.user.upsert({
    where: { email: 'demo@sentriq.app' },
    update: {},
    create: {
      name: 'Amara Solis',
      email: 'demo@sentriq.app',
      passwordHash: userHash,
      role: 'USER',
    },
  });

  // Seed rituals for demo user
  const rituals = [
    { title: 'Morning breathwork', description: '4-7-8 breathing to begin the day with calm', duration: 10, category: 'breathwork', completed: true },
    { title: 'Gratitude journal', description: 'Write 3 things I am grateful for', duration: 5, category: 'journaling', completed: false },
    { title: 'Mindful walk', description: 'Walk in the park without phone', duration: 20, category: 'nature', completed: false },
    { title: 'Body scan meditation', description: 'Full-body awareness scan before sleep', duration: 15, category: 'mindfulness', completed: true },
    { title: 'Evening yoga flow', description: 'Yin yoga for tension release', duration: 30, category: 'movement', completed: false },
  ];

  for (const ritual of rituals) {
    await prisma.ritual.create({ data: { ...ritual, userId: user.id } });
  }

  console.log(`✅ Admin: admin@sentriq.app / admin1234!`);
  console.log(`✅ User:  demo@sentriq.app  / demo1234!`);
  console.log('🌿 Seed complete.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
