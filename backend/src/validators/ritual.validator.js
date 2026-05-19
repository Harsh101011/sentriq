const { z } = require('zod');

const CATEGORIES = [
  'mindfulness', 'movement', 'breathwork',
  'journaling', 'nature', 'rest', 'creativity', 'connection',
];

const createRitualSchema = z.object({
  title: z.string().min(1, 'Title is required.').max(100),
  description: z.string().max(500).optional(),
  duration: z.number().int().min(1).max(480).default(5),
  category: z.enum(CATEGORIES).default('mindfulness'),
  completed: z.boolean().default(false),
});

const updateRitualSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  description: z.string().max(500).nullable().optional(),
  duration: z.number().int().min(1).max(480).optional(),
  category: z.enum(CATEGORIES).optional(),
  completed: z.boolean().optional(),
});

module.exports = { createRitualSchema, updateRitualSchema };
