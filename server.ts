import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import type {
  ContactMessage,
  Profile,
  Project,
  ResumeConfig,
  ResumeEducationItem,
  ResumeExperienceItem,
  ServiceItem,
  SiteSettings,
} from './src/types.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const AUTH_FILE = path.join(DATA_DIR, 'auth.json');
const SESSION_COOKIE_NAME = 'portfolio_owner_session';

const INITIAL_OWNER_LOGIN = 'sirojbek developer';
const INITIAL_OWNER_PASSWORD = 'sirojbek_coder';

interface PortfolioStore {
  profile: Profile;
  projects: Project[];
  messages: ContactMessage[];
  resume: ResumeConfig;
  settings: SiteSettings;
}

interface AuthStore {
  username: string;
  passwordHash: string;
  salt: string;
  sessionSecret: string;
}

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    titleUz: '01. Veb-saytlar va Web Ilovalar',
    titleRu: '01. Веб-сайты и веб-приложения',
    titleEn: '01. Websites & Web Applications',
    descUz:
      'Biznesingiz uchun tezkor landing sahifalar, internet-do‘konlar va zamonaviy SaaS platformalar. Har bir ekran telefon va kompyuterga to‘liq moslashadi.',
    descRu:
      'Быстрые лендинги, интернет-магазины и современные SaaS-платформы. Полная адаптация под мобильные устройства и десктоп.',
    descEn:
      'Fast landing pages, e-commerce stores, and scalable SaaS platforms crafted to adapt seamlessly across mobile and desktop.',
  },
  {
    id: 'srv-2',
    titleUz: '02. Telegram Botlar va Mini-Ilovalar',
    titleRu: '02. Telegram-боты и мини-приложения',
    titleEn: '02. Telegram Bots & Mini Apps',
    descUz:
      'Buyurtma qabul qilish, onlayn to‘lovlar (Click/Payme), mijozlarni ro‘yxatga olish va avtomatik xabarnoma yuboruvchi barqaror Telegram botlar.',
    descRu:
      'Надёжные Telegram-боты для приёма заказов, онлайн-оплаты, записи клиентов и автоматических уведомлений.',
    descEn:
      'Reliable Telegram bots for order intake, online payments, automated client booking, and instant team alerts.',
  },
  {
    id: 'srv-3',
    titleUz: '03. Admin Panellar va API Integratsiya',
    titleRu: '03. Админ-панели и интеграции API',
    titleEn: '03. Admin Panels & API Integrations',
    descUz:
      'Sayt va botlarni yagona boshqaruv panelidan nazorat qilish, hisobotlarni ko‘rish hamda tashqi xizmatlar bilan uzluksiz ulash tizimlari.',
    descRu:
      'Единые панели управления сайтами и ботами, аналитические отчёты и интеграция с внешними сервисами.',
    descEn:
      'Unified dashboards for managing websites and bots, viewing live analytics, and connecting third-party APIs.',
  },
];

const DEFAULT_SETTINGS: SiteSettings = {
  defaultLang: 'uz',
  defaultTheme: 'dark',
  showIntroAnimation: true,
  telegramNotifyEnabled: false,
  telegramBotToken: '',
  telegramChatId: '',
};

const DEFAULT_RESUME: ResumeConfig = {
  summary: '',
  phone: '',
  email: '',
  languagesSpoken: 'O‘zbekcha · Ruscha · Inglizcha',
  experiences: [],
  education: [],
  selectedProjectIds: [],
  showSkills: true,
  showServices: true,
};

const DEFAULT_STORE: PortfolioStore = {
  profile: {
    brandName: 'Sirojbek',
    fullName: 'Sirojbek',
    roleTitle: 'Full-Stack Dasturchi va Bot Muhandisi',
    headline: 'Zamonaviy veb-saytlar va aqlli Telegram botlar yarataman.',
    bio: "Biznesingizni avtomatlashtiradigan tezkor Telegram botlar, qulay admin panellar va zamonaviy veb-ilovalar ishlab chiqaman.",
    aboutText:
      "Men foydalanuvchilar uchun qulay, tezkor va barqaror raqamli mahsulotlar yaratishga ixtisoslashganman. Har bir veb-sayt va Telegram bot mijozning real ehtiyojiga moslab, toza arxitektura asosida quriladi.",
    photoUrl: '',
    location: 'Toshkent, O‘zbekiston',
    experienceYears: '3+',
    telegram: 'https://t.me/',
    instagram: 'https://instagram.com/',
    github: 'https://github.com/',
    skills: [
      'React & TypeScript',
      'Node.js & Express',
      'Telegram Bot API',
      'PostgreSQL & API',
      'Tailwind CSS',
      'Python / Aiogram',
    ],
    services: DEFAULT_SERVICES,
  },
  projects: [
    {
      id: 'starter-web-1',
      title: 'Minimalist E-Commerce Do‘kon',
      type: 'website',
      shortDescription:
        'Tezkor savat, onlayn katalog filtrlari va buyurtmalarni boshqarish tizimiga ega zamonaviy internet-do‘kon.',
      fullDescription:
        'Mijozlar mahsulotlarni qulay ko‘rishi, savatga qo‘shishi va bir necha soniyada buyurtma rasmiylashtirishi uchun yaratilgan to‘liq veb-platforma. Mobil va desktop qurilmalarga to‘liq moslashgan.',
      url: 'https://example.com',
      imageUrl: '/src/assets/images/preview_ecommerce_web_1796295600767.jpg',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      year: '2026',
      featured: true,
      published: true,
      isStarter: true,
      highlights: [
        'Tezkor qidiruv va kategoriya filtrlari',
        'Savat va onlayn buyurtma rasmiylashtirish',
        'Admin panel orqali mahsulotlarni boshqarish',
      ],
      createdAt: '2026-10-15T10:00:00.000Z',
    },
    {
      id: 'starter-bot-1',
      title: 'FreshBites Buyurtma Boti',
      type: 'bot',
      shortDescription:
        'Telegram ichida menyuni ko‘rish, savat yig‘ish va yetkazib berishni kuzatish imkonini beruvchi savdo boti.',
      fullDescription:
        'Kafe va do‘konlar uchun Telegram orqali avtomatik buyurtma qabul qiluvchi bot. Foydalanuvchi rasmli menyudan tanlaydi, lokatsiya yuboradi va administratorga darhol bildirishnoma boradi.',
      url: 'https://t.me/telegram',
      botUsername: '@freshbites_demo_bot',
      imageUrl: '/src/assets/images/preview_telegram_shopbot_1796295600886.jpg',
      techStack: ['Node.js', 'Telegraf', 'Telegram WebApp', 'PostgreSQL'],
      year: '2026',
      featured: true,
      published: true,
      isStarter: true,
      highlights: [
        'Interaktiv tugmalar va rasmli katalog',
        'Click / Payme to‘lov integratsiyasiga tayyor',
        'Admin guruhiga tezkor buyurtma xabarnomasi',
      ],
      createdAt: '2026-09-20T10:00:00.000Z',
    },
    {
      id: 'starter-web-2',
      title: 'FinFlow Analitika Paneli',
      type: 'website',
      shortDescription:
        'Kirim-chiqim, mijozlar oqimi va oylik statistikani real vaqtda ko‘rsatuvchi biznes boshqaruv tizimi.',
      fullDescription:
        'Kompaniyalar uchun moliyaviy va operatsion ko‘rsatkichlarni yagona oynada kuzatish imkonini beruvchi SaaS veb-paneli. Aniq grafiklar va hisobot eksporti bilan jihozlangan.',
      url: 'https://example.com',
      imageUrl: '/src/assets/images/preview_saas_analytics_1796295600134.jpg',
      techStack: ['React', 'Vite', 'Express', 'REST API'],
      year: '2026',
      featured: false,
      published: true,
      isStarter: true,
      highlights: [
        'Real vaqt rejimidagi jadvallar va grafiklar',
        'Foydalanuvchi rollari va xavfsiz kirish',
        'CSV va PDF hisobotlarni yuklab olish',
      ],
      createdAt: '2026-08-10T10:00:00.000Z',
    },
    {
      id: 'starter-bot-2',
      title: 'AvtoBron va Eslatma Boti',
      type: 'bot',
      shortDescription:
        'Mijozlarni navbatga yozish, bo‘sh vaqtlarni tanlash va avtomatik eslatma yuboruvchi yordamchi bot.',
      fullDescription:
        'Klinikalar, o‘quv markazlari va xizmat ko‘rsatish shoxobchalari uchun navbatlarni avtomatlashtiruvchi Telegram bot. Mijoz uchrashuvdan 1 soat oldin avtomatik eslatma oladi.',
      url: 'https://t.me/telegram',
      botUsername: '@avtobron_demo_bot',
      imageUrl: '/src/assets/images/preview_automation_bot_1796295602253.jpg',
      techStack: ['Python', 'Aiogram', 'SQLite', 'Cron'],
      year: '2026',
      featured: false,
      published: true,
      isStarter: true,
      highlights: [
        'Kalendar asosida bo‘sh vaqtlarni tanlash',
        'Avtomatik SMS va Telegram eslatmalar',
        'Administrator uchun kunlik jadval',
      ],
      createdAt: '2026-07-05T10:00:00.000Z',
    },
  ],
  messages: [],
  resume: DEFAULT_RESUME,
  settings: DEFAULT_SETTINGS,
};

function ensureDirs() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function readPortfolio(): PortfolioStore {
  ensureDirs();
  if (!fs.existsSync(PORTFOLIO_FILE)) {
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(DEFAULT_STORE, null, 2), 'utf-8');
    return structuredClone(DEFAULT_STORE);
  }
  try {
    const raw = fs.readFileSync(PORTFOLIO_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PortfolioStore>;
    const profile: Profile = {
      ...DEFAULT_STORE.profile,
      ...(parsed.profile ?? {}),
      services:
        Array.isArray(parsed.profile?.services) && parsed.profile.services.length > 0
          ? parsed.profile.services
          : DEFAULT_SERVICES,
    };
    const settings: SiteSettings = {
      ...DEFAULT_SETTINGS,
      ...(parsed.settings ?? {}),
    };
    const messages: ContactMessage[] = Array.isArray(parsed.messages)
      ? parsed.messages.map((m) => {
          const legacy = m as unknown as Record<string, unknown>;
          return {
            id: String(legacy.id ?? crypto.randomUUID()),
            senderName: String(legacy.senderName ?? ''),
            platform: legacy.platform === 'instagram' ? 'instagram' : 'telegram',
            contactHandle: String(legacy.contactHandle ?? legacy.contactInfo ?? ''),
            message: String(legacy.message ?? ''),
            read: Boolean(legacy.read),
            createdAt: String(legacy.createdAt ?? new Date().toISOString()),
          };
        })
      : [];
    return {
      profile,
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      messages,
      resume: sanitizeResume(parsed.resume),
      settings,
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

function writePortfolio(data: PortfolioStore) {
  ensureDirs();
  fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function ensureAuth(): AuthStore {
  ensureDirs();
  if (fs.existsSync(AUTH_FILE)) {
    try {
      const raw = fs.readFileSync(AUTH_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<AuthStore>;
      if (parsed.username && parsed.passwordHash && parsed.salt && parsed.sessionSecret) {
        return parsed as AuthStore;
      }
    } catch {
      // Fall through to recreate default credentials
    }
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const sessionSecret = crypto.randomBytes(32).toString('hex');
  const passwordHash = hashPassword(INITIAL_OWNER_PASSWORD, salt);
  const auth: AuthStore = {
    username: INITIAL_OWNER_LOGIN,
    passwordHash,
    salt,
    sessionSecret,
  };
  fs.writeFileSync(AUTH_FILE, JSON.stringify(auth, null, 2), 'utf-8');
  return auth;
}

function writeAuth(auth: AuthStore) {
  ensureDirs();
  fs.writeFileSync(AUTH_FILE, JSON.stringify(auth, null, 2), 'utf-8');
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      result[key] = decodeURIComponent(val);
    }
  }
  return result;
}

function signSessionToken(secret: string, username: string): string {
  const payload = Buffer.from(
    JSON.stringify({ username, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined, auth: AuthStore): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', auth.sessionSecret)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      exp?: number;
      username?: string;
    };
    return (
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now() &&
      decoded.username === auth.username
    );
  } catch {
    return false;
  }
}

function setSessionCookie(req: Request, res: Response, token: string) {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
    sameSite: isHttps ? 'none' : 'lax',
    secure: isHttps,
  });
}

function clearSessionCookie(req: Request, res: Response) {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  res.clearCookie(SESSION_COOKIE_NAME, {
    path: '/',
    sameSite: isHttps ? 'none' : 'lax',
    secure: isHttps,
  });
}

function isAuthenticatedRequest(req: Request): { ok: boolean; auth: AuthStore } {
  const auth = ensureAuth();
  const cookies = parseCookies(req.headers.cookie);
  return { ok: verifySessionToken(cookies[SESSION_COOKIE_NAME], auth), auth };
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  const { ok } = isAuthenticatedRequest(req);
  if (!ok) {
    res.status(401).json({ error: 'Ruxsat yo‘q. Iltimos, avval tizimga kiring.' });
    return;
  }
  next();
}

function sanitizeUrl(url: string | undefined, allowEmpty = false): string {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return allowEmpty ? '' : '';
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('tg://') ||
    trimmed.startsWith('/uploads/') ||
    trimmed.startsWith('/src/assets/')
  ) {
    return trimmed.slice(0, 1000);
  }
  if (trimmed.startsWith('@')) {
    return `https://t.me/${trimmed.slice(1).replace(/[^a-zA-Z0-9_]/g, '')}`;
  }
  return `https://${trimmed.slice(0, 900)}`;
}

function sanitizeImageUrl(url: string | undefined): string {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('/uploads/') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  ) {
    return trimmed.slice(0, 1500);
  }
  return '';
}

function clampStr(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

function sanitizeStringArray(val: unknown, maxItems: number, maxItemLen: number): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === 'string' ? item.trim().slice(0, maxItemLen) : ''))
    .filter(Boolean)
    .slice(0, maxItems);
}

function sanitizeServices(val: unknown): ServiceItem[] {
  if (!Array.isArray(val)) return DEFAULT_SERVICES;
  const cleaned: ServiceItem[] = [];
  for (const item of val.slice(0, 10)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const titleUz = clampStr(obj.titleUz, 140);
    if (!titleUz) continue;
    cleaned.push({
      id: clampStr(obj.id, 64) || crypto.randomUUID(),
      titleUz,
      titleRu: clampStr(obj.titleRu, 140) || titleUz,
      titleEn: clampStr(obj.titleEn, 140) || titleUz,
      descUz: clampStr(obj.descUz, 500),
      descRu: clampStr(obj.descRu, 500),
      descEn: clampStr(obj.descEn, 500),
    });
  }
  return cleaned;
}

function sanitizeResume(val: unknown): ResumeConfig {
  if (!val || typeof val !== 'object') return structuredClone(DEFAULT_RESUME);
  const obj = val as Record<string, unknown>;

  const experiences: ResumeExperienceItem[] = Array.isArray(obj.experiences)
    ? obj.experiences
        .slice(0, 12)
        .map((item) => {
          const r = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
          return {
            id: clampStr(r.id, 64) || crypto.randomUUID(),
            role: clampStr(r.role, 120),
            company: clampStr(r.company, 120),
            period: clampStr(r.period, 80),
            description: clampStr(r.description, 450),
          };
        })
        .filter((e) => e.role || e.company || e.description)
    : [];

  const education: ResumeEducationItem[] = Array.isArray(obj.education)
    ? obj.education
        .slice(0, 8)
        .map((item) => {
          const r = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
          return {
            id: clampStr(r.id, 64) || crypto.randomUUID(),
            institution: clampStr(r.institution, 140),
            degree: clampStr(r.degree, 140),
            period: clampStr(r.period, 80),
          };
        })
        .filter((e) => e.institution || e.degree)
    : [];

  return {
    summary: clampStr(obj.summary, 1200),
    phone: clampStr(obj.phone, 50),
    email: clampStr(obj.email, 120),
    languagesSpoken:
      typeof obj.languagesSpoken === 'string'
        ? obj.languagesSpoken.trim().slice(0, 200)
        : DEFAULT_RESUME.languagesSpoken,
    experiences,
    education,
    selectedProjectIds: sanitizeStringArray(obj.selectedProjectIds, 20, 80),
    showSkills: obj.showSkills !== false,
    showServices: obj.showServices !== false,
  };
}

async function forwardToTelegramBot(settings: SiteSettings, msg: ContactMessage) {
  if (!settings.telegramNotifyEnabled || !settings.telegramBotToken || !settings.telegramChatId) {
    return;
  }
  try {
    const platformLabel = msg.platform === 'instagram' ? 'Instagram' : 'Telegram';
    const text = [
      '📩 Portfolyodan yangi xabar!',
      `👤 Ism: ${msg.senderName}`,
      `📱 Tarmoq: ${platformLabel} (${msg.contactHandle})`,
      `💬 Xabar:\n${msg.message}`,
    ].join('\n');

    await fetch(`https://api.telegram.org/bot${settings.telegramBotToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: settings.telegramChatId,
        text,
      }),
    });
  } catch {
    // Ignore external bot delivery failure so user inquiry still saves
  }
}

async function startServer() {
  ensureDirs();
  ensureAuth();
  const app = express();

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

  // Public Portfolio API
  app.get('/api/portfolio', (_req, res) => {
    const store = readPortfolio();
    res.json({
      profile: store.profile,
      projects: store.projects.filter((p) => p.published),
      resume: store.resume,
      settings: {
        defaultLang: store.settings.defaultLang,
        defaultTheme: store.settings.defaultTheme,
        showIntroAnimation: store.settings.showIntroAnimation,
      },
    });
  });

  // Public Contact Form API (Telegram or Instagram)
  app.post('/api/messages', async (req, res) => {
    const senderName = clampStr(req.body?.senderName, 120);
    const platform = req.body?.platform === 'instagram' ? 'instagram' : 'telegram';
    const contactHandle = clampStr(req.body?.contactHandle, 160);
    const message = clampStr(req.body?.message, 2000);

    if (!senderName || !contactHandle || !message) {
      res.status(400).json({ error: 'Iltimos, barcha maydonlarni to‘ldiring.' });
      return;
    }

    const store = readPortfolio();
    const newMsg: ContactMessage = {
      id: crypto.randomUUID(),
      senderName,
      platform,
      contactHandle,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    };
    store.messages.unshift(newMsg);
    writePortfolio(store);

    await forwardToTelegramBot(store.settings, newMsg);
    res.status(201).json({ ok: true });
  });

  // Auth Status
  app.get('/api/auth/status', (req, res) => {
    const { ok, auth } = isAuthenticatedRequest(req);
    res.json({
      isAuthenticated: ok,
      username: ok ? auth.username : null,
    });
  });

  // Login with username + password
  app.post('/api/auth/login', (req, res) => {
    const auth = ensureAuth();
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';

    const usernameMatch = username.toLowerCase() === auth.username.trim().toLowerCase();
    const candidateHash = hashPassword(password, auth.salt);
    const a = Buffer.from(candidateHash, 'hex');
    const b = Buffer.from(auth.passwordHash, 'hex');
    const passwordMatch = a.length === b.length && crypto.timingSafeEqual(a, b);

    if (!usernameMatch || !passwordMatch) {
      res.status(401).json({ error: 'Login yoki parol noto‘g‘ri.' });
      return;
    }

    const token = signSessionToken(auth.sessionSecret, auth.username);
    setSessionCookie(req, res, token);
    res.json({ ok: true, username: auth.username });
  });

  // Logout
  app.post('/api/auth/logout', (req, res) => {
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });

  // Change Username & Password
  app.post('/api/auth/change-credentials', requireAuth, (req, res) => {
    const auth = ensureAuth();
    const newUsername = clampStr(req.body?.newUsername, 80) || auth.username;
    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword.trim() : '';
    const newPassword =
      typeof req.body?.newPassword === 'string' ? req.body.newPassword.trim() : '';

    const candidateHash = hashPassword(currentPassword, auth.salt);
    const a = Buffer.from(candidateHash, 'hex');
    const b = Buffer.from(auth.passwordHash, 'hex');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      res.status(401).json({ error: 'Amaldagi parol noto‘g‘ri.' });
      return;
    }

    if (newUsername.length < 3) {
      res.status(400).json({ error: 'Login kamida 3 ta belgidan iborat bo‘lishi kerak.' });
      return;
    }

    const targetPassword = newPassword || currentPassword;
    if (targetPassword.length < 4 || targetPassword.length > 100) {
      res.status(400).json({ error: 'Yangi parol kamida 4 ta belgidan iborat bo‘lishi kerak.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const sessionSecret = crypto.randomBytes(32).toString('hex');
    const passwordHash = hashPassword(targetPassword, salt);
    writeAuth({ username: newUsername, passwordHash, salt, sessionSecret });

    const token = signSessionToken(sessionSecret, newUsername);
    setSessionCookie(req, res, token);
    res.json({ ok: true, username: newUsername });
  });

  // Admin Dashboard Data
  app.get('/api/admin/data', requireAuth, (_req, res) => {
    const store = readPortfolio();
    res.json(store);
  });

  // Update Profile
  app.put('/api/admin/profile', requireAuth, (req, res) => {
    const store = readPortfolio();
    const body = req.body ?? {};
    const updated: Profile = {
      brandName: clampStr(body.brandName, 50) || store.profile.brandName,
      fullName: clampStr(body.fullName, 80) || store.profile.fullName,
      roleTitle: clampStr(body.roleTitle, 120),
      headline: clampStr(body.headline, 220),
      bio: clampStr(body.bio, 500),
      aboutText: clampStr(body.aboutText, 1200),
      photoUrl: sanitizeImageUrl(body.photoUrl),
      location: clampStr(body.location, 100),
      experienceYears: clampStr(body.experienceYears, 20),
      telegram: sanitizeUrl(body.telegram, true),
      instagram: sanitizeUrl(body.instagram, true),
      github: sanitizeUrl(body.github, true),
      skills: sanitizeStringArray(body.skills, 24, 40),
      services:
        body.services !== undefined ? sanitizeServices(body.services) : store.profile.services,
    };
    store.profile = updated;
    writePortfolio(store);
    res.json({ profile: updated });
  });

  // Update Settings
  app.put('/api/admin/settings', requireAuth, (req, res) => {
    const store = readPortfolio();
    const body = req.body ?? {};
    const lang = body.defaultLang === 'ru' || body.defaultLang === 'en' ? body.defaultLang : 'uz';
    const theme = body.defaultTheme === 'light' ? 'light' : 'dark';
    const updated: SiteSettings = {
      defaultLang: lang,
      defaultTheme: theme,
      showIntroAnimation: body.showIntroAnimation !== false,
      telegramNotifyEnabled: Boolean(body.telegramNotifyEnabled),
      telegramBotToken: clampStr(body.telegramBotToken, 160),
      telegramChatId: clampStr(body.telegramChatId, 80),
    };
    store.settings = updated;
    writePortfolio(store);
    res.json({ settings: updated });
  });

  // Update Resume Config
  app.put('/api/admin/resume', requireAuth, (req, res) => {
    const store = readPortfolio();
    const updated = sanitizeResume(req.body);
    store.resume = updated;
    writePortfolio(store);
    res.json({ resume: updated });
  });

  // Create Project (Website or Bot)
  app.post('/api/admin/projects', requireAuth, (req, res) => {
    const body = req.body ?? {};
    const title = clampStr(body.title, 120);
    const shortDescription = clampStr(body.shortDescription, 300);
    const fullDescription = clampStr(body.fullDescription, 2500) || shortDescription;
    const type = body.type === 'bot' ? 'bot' : 'website';
    const botUsername = clampStr(body.botUsername, 64);
    let url = sanitizeUrl(body.url, true);
    if (!url && type === 'bot' && botUsername) {
      url = sanitizeUrl(botUsername, true);
    }

    if (!title || !shortDescription) {
      res.status(400).json({ error: 'Loyiha nomi va qisqa tavsifi majburiy.' });
      return;
    }

    const project: Project = {
      id: crypto.randomUUID(),
      title,
      type,
      shortDescription,
      fullDescription,
      url,
      botUsername,
      imageUrl: sanitizeImageUrl(body.imageUrl),
      techStack: sanitizeStringArray(body.techStack, 12, 32),
      year: clampStr(body.year, 10) || String(new Date().getFullYear()),
      featured: Boolean(body.featured),
      published: body.published !== false,
      isStarter: false,
      highlights: sanitizeStringArray(body.highlights, 10, 160),
      createdAt: new Date().toISOString(),
    };

    const store = readPortfolio();
    store.projects.unshift(project);
    writePortfolio(store);
    res.status(201).json({ project });
  });

  // Update Project
  app.put('/api/admin/projects/:id', requireAuth, (req, res) => {
    const store = readPortfolio();
    const idx = store.projects.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Loyiha topilmadi.' });
      return;
    }

    const current = store.projects[idx];
    const body = req.body ?? {};
    const nextType = body.type === 'bot' || body.type === 'website' ? body.type : current.type;
    const nextBotUsername =
      body.botUsername !== undefined ? clampStr(body.botUsername, 64) : current.botUsername;
    let nextUrl = body.url !== undefined ? sanitizeUrl(body.url, true) : current.url;
    if (!nextUrl && nextType === 'bot' && nextBotUsername) {
      nextUrl = sanitizeUrl(nextBotUsername, true);
    }

    const updated: Project = {
      ...current,
      title: body.title !== undefined ? clampStr(body.title, 120) || current.title : current.title,
      type: nextType,
      shortDescription:
        body.shortDescription !== undefined
          ? clampStr(body.shortDescription, 300) || current.shortDescription
          : current.shortDescription,
      fullDescription:
        body.fullDescription !== undefined
          ? clampStr(body.fullDescription, 2500)
          : current.fullDescription,
      url: nextUrl,
      botUsername: nextBotUsername,
      imageUrl:
        body.imageUrl !== undefined ? sanitizeImageUrl(body.imageUrl) : current.imageUrl,
      techStack:
        body.techStack !== undefined
          ? sanitizeStringArray(body.techStack, 12, 32)
          : current.techStack,
      year: body.year !== undefined ? clampStr(body.year, 10) : current.year,
      featured: body.featured !== undefined ? Boolean(body.featured) : current.featured,
      published: body.published !== undefined ? Boolean(body.published) : current.published,
      highlights:
        body.highlights !== undefined
          ? sanitizeStringArray(body.highlights, 10, 160)
          : current.highlights,
    };

    store.projects[idx] = updated;
    writePortfolio(store);
    res.json({ project: updated });
  });

  // Delete Project
  app.delete('/api/admin/projects/:id', requireAuth, (req, res) => {
    const store = readPortfolio();
    store.projects = store.projects.filter((p) => p.id !== req.params.id);
    writePortfolio(store);
    res.json({ ok: true });
  });

  // Clear Starter Projects
  app.delete('/api/admin/projects-starter', requireAuth, (_req, res) => {
    const store = readPortfolio();
    store.projects = store.projects.filter((p) => !p.isStarter);
    writePortfolio(store);
    res.json({ ok: true });
  });

  // Mark Message Read
  app.patch('/api/admin/messages/:id/read', requireAuth, (req, res) => {
    const store = readPortfolio();
    const msg = store.messages.find((m) => m.id === req.params.id);
    if (!msg) {
      res.status(404).json({ error: 'Xabar topilmadi.' });
      return;
    }
    msg.read = Boolean(req.body?.read);
    writePortfolio(store);
    res.json({ ok: true });
  });

  // Delete Message
  app.delete('/api/admin/messages/:id', requireAuth, (req, res) => {
    const store = readPortfolio();
    store.messages = store.messages.filter((m) => m.id !== req.params.id);
    writePortfolio(store);
    res.json({ ok: true });
  });

  // Upload Image (Base64 Data URL -> /uploads/<id>.<ext>)
  app.post('/api/admin/upload', requireAuth, (req, res) => {
    const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      res.status(400).json({ error: 'Faqat PNG, JPG, WEBP yoki GIF rasm yuklash mumkin.' });
      return;
    }

    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 5 * 1024 * 1024) {
      res.status(400).json({ error: 'Rasm hajmi 5 MB dan oshmasligi kerak.' });
      return;
    }

    const filename = `${crypto.randomUUID()}.${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer);
    res.json({ url: `/uploads/${filename}` });
  });

  // Vite dev middleware or production static files
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
