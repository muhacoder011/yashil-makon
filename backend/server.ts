import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from './generated/prisma/client';

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });
const app = express();

app.use(cors());
app.use(express.json());

// Auth: Register
app.post('/api/auth/register', async (req, res) => {
  const { name, mahalla, password } = req.body;
  if (!name || !mahalla || !password) {
    return res.status(400).json({ error: 'Barcha maydonlarni to\'ldiring!' });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: 'Parol kamida 4 belgidan iborat bo\'lishi kerak!' });
  }
  try {
    const existing = await prisma.user.findUnique({ where: { name } });
    if (existing) {
      return res.status(400).json({ error: 'Bu ism bilan foydalanuvchi allaqachon mavjud!' });
    }
    const user = await prisma.user.create({
      data: { name, mahalla, password, coins: 0 }
    });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Auth: Login
app.post('/api/auth/login', async (req, res) => {
  const { name, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { name } });
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Ism yoki parol noto\'g\'ri!' });
    }
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Users: Get all for admin
app.get('/api/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { coins: 'desc' }
    });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Users: Update coins
app.post('/api/users/update-coins', async (req, res) => {
  const { id, coinsToAdd } = req.body;
  try {
    const user = await prisma.user.update({
      where: { id },
      data: { coins: { increment: coinsToAdd } }
    });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Admin: Reset coins
app.post('/api/users/reset-coins/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.update({
      where: { id },
      data: { coins: 0 }
    });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Admin: Delete user
app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Activities =====

// Log an activity
app.post('/api/activities', async (req, res) => {
  const { userId, direction, activityType, description, coinsAwarded } = req.body;
  if (!userId || !direction || !activityType) {
    return res.status(400).json({ error: 'userId, direction va activityType talab qilinadi' });
  }
  try {
    const activity = await prisma.activity.create({
      data: { userId, direction, activityType, description: description || '', coinsAwarded: coinsAwarded || 0 }
    });
    res.json(activity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Get user's activities
app.get('/api/activities/:userId', async (req, res) => {
  const { userId } = req.params;
  const { direction, limit } = req.query;
  try {
    const where = { userId };
    if (direction) where.direction = direction;
    const activities = await prisma.activity.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit ? parseInt(limit) : 50,
    });
    res.json(activities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Get user stats per direction
app.get('/api/stats/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    // Get total coins per direction
    const directionCoins = await prisma.activity.groupBy({
      by: ['direction'],
      where: { userId },
      _sum: { coinsAwarded: true },
      _count: { id: true },
    });

    // Get total activities count
    const totalActivities = await prisma.activity.count({ where: { userId } });

    // Get user
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return res.status(404).json({ error: 'Foydalanuvchi topilmadi' });

    // Build direction stats
    const directions = ['jasorat', 'ibrat', 'ustoz', 'yashil-makon', 'mutolaa'];
    const stats = directions.map(dir => {
      const found = directionCoins.find(d => d.direction === dir);
      return {
        direction: dir,
        coins: found?._sum?.coinsAwarded || 0,
        activities: found?._count?.id || 0,
      };
    });

    res.json({
      user: { id: user.id, name: user.name, mahalla: user.mahalla, coins: user.coins },
      directionStats: stats,
      totalActivities,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Get all activities (admin)
app.get('/api/admin/activities', async (req, res) => {
  const { limit } = req.query;
  try {
    const activities = await prisma.activity.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit ? parseInt(limit) : 100,
      include: { user: { select: { name: true, mahalla: true } } },
    });
    res.json(activities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
