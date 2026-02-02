import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = express.Router();

router.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({error: 'email and password required'});
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({error: 'email exists'});
  const hash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, passwordHash: hash } });
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'secret');
  res.json({ token, user: { id: user.id, email: user.email } });
});

// lightweight login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({error: 'email and password required'});
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({error: 'invalid credentials'});
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({error: 'invalid credentials'});
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'secret');
  res.json({ token, user: { id: user.id, email: user.email } });
});

export default router;
