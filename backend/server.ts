import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from './generated/prisma/client.js';
/** Generate a random 6-digit OTP code */
function generateOtpCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });
const app = express();

const JWT_SECRET = process.env.JWT_SECRET || 'yashil-makon-secret-key-change-in-production';
const SALT_ROUNDS = 10;
const OTP_EXPIRY_MINUTES = 5;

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
  const { name, phone, mahalla, password, direction } = req.body;
  const normalizedPhone = phone ? phone.replace(/[^0-9]/g, '') : '';
  if (!normalizedPhone || !mahalla || !password) {
    return res.status(400).json({ error: 'Telefon raqam, mahalla va parol majburiy!' });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: 'Parol kamida 4 belgidan iborat bo\'lishi kerak!' });
  }
  try {
    // Check if phone already exists (try normalized then original)
    let existingPhone = await prisma.user.findUnique({ where: { phone: normalizedPhone } });
    if (!existingPhone && phone !== normalizedPhone) {
      existingPhone = await prisma.user.findUnique({ where: { phone } });
    }
    if (existingPhone) {
      return res.status(400).json({ error: 'Bu telefon raqam allaqachon ro\'yxatdan o\'tgan!' });
    }

    // Check OTP verification
    const verifiedOtp = await prisma.otp.findFirst({
      where: { phone: normalizedPhone, verified: true },
      orderBy: { createdAt: 'desc' },
    });
    if (!verifiedOtp) {
      return res.status(400).json({ error: 'Telefon raqam tasdiqlanmagan. Avval SMS kodni tasdiqlang!' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Use name if provided, otherwise use phone as fallback display name
    const displayName = name || normalizedPhone;

    const user = await prisma.user.create({
      data: { name: displayName, phone: normalizedPhone, mahalla, password: hashedPassword, coins: 0, direction: direction || null }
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
  const { phone, password } = req.body;
  const normalizedPhone = phone ? phone.replace(/[^0-9]/g, '') : '';
  if (!normalizedPhone || !password) {
    return res.status(400).json({ error: 'Telefon raqam va parol majburiy!' });
  }
  try {
    // Try normalized phone first, then original for backward compatibility
    let user = await prisma.user.findUnique({ where: { phone: normalizedPhone } });
    if (!user && phone !== normalizedPhone) {
      user = await prisma.user.findUnique({ where: { phone } });
    }

    if (!user) {
      return res.status(401).json({ error: 'Telefon raqam yoki parol noto\'g\'ri!' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Telefon raqam yoki parol noto\'g\'ri!' });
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

// ===== OTP: Send verification code =====
app.post('/api/auth/send-otp', async (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ error: 'Telefon raqam kiritilmagan!' });
  }
  try {
    // Normalize phone: remove +, spaces, dashes
    const normalizedPhone = phone.replace(/[^0-9]/g, '');
    if (normalizedPhone.length < 10) {
      return res.status(400).json({ error: 'Telefon raqam noto\'g\'ri formatda!' });
    }

    // Check if phone already registered (try normalized then original)
    let existingUser = await prisma.user.findUnique({ where: { phone: normalizedPhone } });
    if (!existingUser && phone !== normalizedPhone) {
      existingUser = await prisma.user.findUnique({ where: { phone } });
    }
    if (existingUser) {
      return res.status(400).json({ error: 'Bu telefon raqam allaqachon ro\'yxatdan o\'tgan!' });
    }

    // Generate OTP code
    const code = generateOtpCode();
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    // Save OTP to database
    await prisma.otp.create({
      data: { phone: normalizedPhone, code, expiresAt },
    });

    const response: any = {
      message: 'Tasdiqlash kodi yuborildi',
      code,
      devMode: true,
      expiresIn: OTP_EXPIRY_MINUTES * 60,
    };

    res.json(response);
  } catch (err) {
    console.error(err);
    if (err instanceof Error && err.message.startsWith('SMS')) {
      return res.status(500).json({ error: err.message });
    }
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== OTP: Verify code =====
app.post('/api/auth/verify-otp', async (req, res) => {
  const { phone, code } = req.body;
  if (!phone || !code) {
    return res.status(400).json({ error: 'Telefon raqam va kod kiritilmagan!' });
  }
  try {
    const normalizedPhone = phone.replace(/[^0-9]/g, '');

    // Find the latest unverified OTP for this phone
    const otp = await prisma.otp.findFirst({
      where: {
        phone: normalizedPhone,
        code,
        verified: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!otp) {
      // Check if a valid but expired OTP exists
      const expiredOtp = await prisma.otp.findFirst({
        where: {
          phone: normalizedPhone,
          code,
          verified: false,
          expiresAt: { lte: new Date() },
        },
        orderBy: { createdAt: 'desc' },
      });
      if (expiredOtp) {
        return res.status(400).json({ error: 'Kod muddati tugagan. Yangi kod so\'rang!' });
      }
      return res.status(400).json({ error: 'Noto\'g\'ri kod!' });
    }

    // Mark OTP as verified
    await prisma.otp.update({
      where: { id: otp.id },
      data: { verified: true },
    });

    res.json({ message: 'Telefon raqam tasdiqlandi' });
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
    const where: Record<string, unknown> = { userId };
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

// ===== Admin: Verify admin role middleware =====
function verifyAdminRole(...allowedRoles) {
  return async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Token talab qilinadi' });
    }
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = await prisma.user.findUnique({ where: { id: decoded.id } });
      if (!user) return res.status(401).json({ error: 'Foydalanuvchi topilmadi' });
      if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        return res.status(403).json({ error: 'Sizda bu amalni bajarish uchun huquq yo\'q' });
      }
      req.userId = user.id;
      req.userRole = user.role;
      req.userDirection = user.direction;
      next();
    } catch {
      return res.status(401).json({ error: 'Token yaroqsiz' });
    }
  };
}

// ===== Video Lessons =====

// Create a video lesson (only ustoz admin)
app.post('/api/admin/video-lessons', verifyAdminRole('super_admin', 'direction_admin'), async (req, res) => {
  const { title, description, videoUrl } = req.body;
  
  // Faqat super_admin yoki ustoz yo'nalishidagi admin yaratishi mumkin
  if (req.userRole !== 'super_admin' && req.userDirection !== 'ustoz') {
    return res.status(403).json({ error: 'Faqat Ustoz AI admini video dars qo\'sha oladi' });
  }

  if (!title || !videoUrl) {
    return res.status(400).json({ error: 'Sarlavha va video URL majburiy!' });
  }

  try {
    const lesson = await prisma.videoLesson.create({
      data: {
        title,
        description: description || '',
        videoUrl,
        direction: 'ustoz',
        createdById: req.userId,
      },
    });
    res.status(201).json(lesson);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Get all video lessons
app.get('/api/admin/video-lessons', async (req, res) => {
  try {
    const lessons = await prisma.videoLesson.findMany({
      orderBy: { createdAt: 'desc' },
      include: { createdBy: { select: { name: true } } },
    });
    res.json(lessons);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// Delete a video lesson
app.delete('/api/admin/video-lessons/:id', verifyAdminRole('super_admin', 'direction_admin'), async (req, res) => {
  const { id } = req.params;
  try {
    const lesson = await prisma.videoLesson.findUnique({ where: { id } });
    if (!lesson) return res.status(404).json({ error: 'Video dars topilmadi' });
    
    // Faqat super_admin yoki o'z yaratgan darsini o'chira oladi
    if (req.userRole !== 'super_admin' && lesson.createdById !== req.userId) {
      return res.status(403).json({ error: 'Siz bu darsni o\'chira olmaysiz' });
    }

    await prisma.videoLesson.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// ===== Direction Admin: Get direction-specific data =====
app.get('/api/admin/direction/:direction', async (req, res) => {
  const { direction } = req.params;
  const { limit } = req.query;
  try {
    const activities = await prisma.activity.findMany({
      where: { direction },
      orderBy: { createdAt: 'desc' },
      take: limit ? parseInt(limit) : 100,
      include: { user: { select: { name: true, mahalla: true } } },
    });
    const users = await prisma.user.findMany({ orderBy: { coins: 'desc' } });
    const videoLessons = await prisma.videoLesson.findMany({
      where: { direction },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ activities, users, videoLessons });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server xatosi' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
