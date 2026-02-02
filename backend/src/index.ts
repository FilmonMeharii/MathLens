import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import adminRoutes from './routes/admin';
import practiceRoutes from './routes/practice';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({status: 'ok'}));

// Auth
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/practice', practiceRoutes);

// basic error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);
  res.status(500).json({ error: 'internal' });
});

const port = process.env.PORT || 4000;
const server = app.listen(port, () => {
  console.log(`Backend listening on ${port} (pid=${process.pid})`);
});

process.on('uncaughtException', (err) => {
  console.error('uncaughtException', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('unhandledRejection', reason);
});
