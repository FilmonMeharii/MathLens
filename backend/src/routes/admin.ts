import express from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const router = express.Router();

// List problems
router.get('/problems', async (_req, res) => {
  const problems = await prisma.problem.findMany();
  res.json(problems);
});

// Create problem
router.post('/problems', async (req, res) => {
  const { grade, skillCategory, curriculumTag, templateText, difficulty } = req.body;
  const p = await prisma.problem.create({ data: { grade, skillCategory, curriculumTag, templateText, difficulty } });
  res.json(p);
});

export default router;
