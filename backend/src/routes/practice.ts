import express from 'express';
import { PrismaClient } from '@prisma/client';
import { personalizeTemplate } from '../personalization';

const prisma = new PrismaClient();
const router = express.Router();

// Returns a personalized problem for a user (simple version)
router.get('/next', async (req, res) => {
  const userId = Number(req.query.userId);
  if (!userId) return res.status(400).json({ error: 'userId required' });

  const user = await prisma.user.findUnique({ where: { id: userId }, include: { interests: { include: { interest: true } } } });
  if (!user) return res.status(404).json({ error: 'user not found' });

  // pick a problem for user's grade (fallback to any)
  const problems = await prisma.problem.findMany({ where: { grade: user.grade || undefined } });
  const problem = problems.length ? problems[Math.floor(Math.random()*problems.length)] : (await prisma.problem.findFirst());
  const interests = user.interests.map(ui => ui.interest);
  const personalized = personalizeTemplate(problem?.templateText || 'Problem not found', interests);
  res.json({ problemId: problem?.id, text: personalized, original: problem?.templateText });
});

// Record attempt
router.post('/attempt', async (req, res) => {
  const { userId, problemId, correct, timeTakenMs, difficultyAtTry } = req.body;
  const a = await prisma.attempt.create({ data: { userId, problemId, correct, timeTakenMs, difficultyAtTry } });
  res.json(a);
});

export default router;
