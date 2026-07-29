import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from './generated/prisma/client';

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });
const app = express();

const JWT_SECRET = process.env.JWT_SECRET || 'yashil-makon-secret-key-change-in-production';
const SALT_ROUNDS = 10;

app.use(cors());
app.use(express.json());

// ===== JWT Middleware =====
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token talab qilinadi' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ error: 'Token yaroqsiz yoki muddati o\'tgan' });
  }
}

// Helper: Strip password from user object
function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
}

// ===== Auth: Register =====
app.post('/api/auth/register', async (req, res) => {
  const { name, phone, mahalla, password } = req.body;
  if (!name || !mahalla || !password) {
    return res.status(400).json({ error: 'Ism, mahalla va parol majburiy!' });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: 'Parol kamida 4 belgidan iborat bo\'lishi kerak!' });
  }
  try {
    // Check if name already exists
    const existingName = await prisma.user.findUnique({ where: { name } });
    if (existingName) {
      return res.status(400).json({ error: 'Bu ism bilan foydalanuvchi allaqachon mavjud!' });
    }

    // Check if phone already exists (if provided)
    if (phone) {
      const existingPhone = await prisma.user.findUnique({ where: { phone } });
      if (existingPhone) {
        return res.status(400).json({ error: 'Bu telefon raqam allaqachon ro\'yxatdan o\'tgan!' });
      }
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await prisma.user.create({
      data: { name, phone: phone || null, mahalla, password: hashedPassword, coins: 0 }
    });

    // Generate JWT
    const token = jwt.sign({ id: user.id, name: user.name }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Auth: Login =====
app.post('/api/auth/login', async (req, res) => {
  const { name, phone, password } = req.body;
  if ((!name && !phone) || !password) {
    return res.status(400).json({ error: 'Ism (yoki telefon) va parol majburiy!' });
  }
  try {
    let user;
    if (phone) {
      user = await prisma.user.findUnique({ where: { phone } });
    } else {
      user = await prisma.user.findUnique({ where: { name } });
    }

    if (!user) {
      return res.status(401).json({ error: 'Ism/telefon yoki parol noto\'g\'ri!' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Ism/telefon yoki parol noto\'g\'ri!' });
    }

    // Generate JWT
    const token = jwt.sign({ id: user.id, name: user.name }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Auth: Get current user from token =====
app.get('/api/auth/me', verifyToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) {
      return res.status(404).json({ error: 'Foydalanuvchi topilmadi' });
    }
    res.json(sanitizeUser(user));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Users: Get all for admin =====
app.get('/api/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { coins: 'desc' }
    });
    res.json(users.map(sanitizeUser));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Users: Update coins =====
app.post('/api/users/update-coins', async (req, res) => {
  const { id, coinsToAdd } = req.body;
  try {
    const user = await prisma.user.update({
      where: { id },
      data: { coins: { increment: coinsToAdd } }
    });
    res.json(sanitizeUser(user));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Admin: Reset coins =====
app.post('/api/users/reset-coins/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.update({
      where: { id },
      data: { coins: 0 }
    });
    res.json(sanitizeUser(user));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Admin: Delete user =====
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
    const directionCoins = await prisma.activity.groupBy({
      by: ['direction'],
      where: { userId },
      _sum: { coinsAwarded: true },
      _count: { id: true },
    });

    const totalActivities = await prisma.activity.count({ where: { userId } });

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return res.status(404).json({ error: 'Foydalanuvchi topilmadi' });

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

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
