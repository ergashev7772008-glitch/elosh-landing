import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.resolve('/tmp', 'elosh-data')
  : path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'elosh-store.json');

// Confine storage path strictly inside DATA_DIR
if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid store path configuration');
}

const CANONICAL_PRICES: Record<
  string,
  { price: number; labelUz: string; labelRu: string; labelEn: string }
> = {
  '1x': { price: 35000, labelUz: '1 porsiya', labelRu: '1 порция', labelEn: '1 Portion' },
  '1.5x': { price: 50000, labelUz: '1.5 porsiya', labelRu: '1.5 порции', labelEn: '1.5 Portion' },
  'set-2': { price: 70000, labelUz: '2 kishilik', labelRu: 'На 2 персоны', labelEn: 'For 2 Guests' },
  'set-4': { price: 135000, labelUz: '4 kishilik', labelRu: 'На 4 персоны', labelEn: 'For 4 Guests' },
};

const FREE_DELIVERY_THRESHOLD = 120000;
const STANDARD_DELIVERY_FEE = 15000;
const VALID_STATUSES = ['new', 'preparing', 'on_way', 'delivered'] as const;
type OrderStatus = (typeof VALID_STATUSES)[number];

interface StoredOrderItem {
  variantId: string;
  quantity: number;
  unitPrice: number;
  label: { uz: string; ru: string; en: string };
}

interface StoredOrder {
  id: string;
  orderNumber: string;
  fulfillmentType: 'delivery' | 'pickup';
  customerName: string;
  phone: string;
  district: string;
  address: string;
  coordinates?: { lat: number; lon: number };
  yandexLink?: string;
  paymentMethod: 'cash' | 'card' | 'payme';
  note?: string;
  items: StoredOrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: number;
}

interface AdminCredential {
  salt: string;
  hash: string;
}

interface StoreSchema {
  adminCredential: AdminCredential | null;
  sessionSecret?: string;
  orders: StoredOrder[];
}

function ensureStore(): StoreSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreSchema = {
      adminCredential: null,
      sessionSecret: crypto.randomBytes(32).toString('hex'),
      orders: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as StoreSchema;
    return {
      adminCredential: parsed.adminCredential ?? null,
      sessionSecret: parsed.sessionSecret,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch {
    return { adminCredential: null, orders: [] };
  }
}

function writeStore(store: StoreSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tempPath = path.resolve(DATA_DIR, `elosh-store.${process.pid}.tmp`);
  if (!tempPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp store path');
  }
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

function hashPasscode(passcode: string, salt?: string): AdminCredential {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, usedSalt, 64).toString('hex');
  return { salt: usedSalt, hash: derived };
}

function verifyPasscodeMatch(input: string, expectedPlain: string): boolean {
  const inputDigest = crypto.createHash('sha256').update(input).digest();
  const expectedDigest = crypto.createHash('sha256').update(expectedPlain).digest();
  return crypto.timingSafeEqual(inputDigest, expectedDigest);
}

function verifyStoredCredential(input: string, cred: AdminCredential): boolean {
  const derived = crypto.scryptSync(input, cred.salt, 64);
  const storedBuf = Buffer.from(cred.hash, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function sanitizeYandexUrl(urlInput: unknown): string | undefined {
  if (typeof urlInput !== 'string') return undefined;
  const trimmed = urlInput.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return undefined;
    }
    return parsed.toString();
  } catch {
    return undefined;
  }
}

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');
const revokedTokens = new Set<string>();
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

function getSigningKey(store: StoreSchema): Buffer {
  const explicitSecret = (process.env.SESSION_SECRET || '').trim();
  if (explicitSecret) {
    return crypto.createHash('sha256').update(explicitSecret).digest();
  }
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPasscode) {
    return crypto
      .createHash('sha256')
      .update(`elosh-session:${envPasscode}`)
      .digest();
  }
  if (!store.sessionSecret) {
    store.sessionSecret = crypto.randomBytes(32).toString('hex');
    writeStore(store);
  }
  return crypto.createHash('sha256').update(store.sessionSecret || EPHEMERAL_SECRET).digest();
}

function issueSessionToken(store: StoreSchema): string {
  const payload = Buffer.from(
    JSON.stringify({
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(12).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningKey(store))
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string, store: StoreSchema): boolean {
  if (!token || revokedTokens.has(token)) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningKey(store))
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { exp?: number };
    return typeof parsed.exp === 'number' && Date.now() <= parsed.exp;
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const store = ensureStore();
  if (!verifySessionToken(token, store)) {
    res.status(401).json({ error: 'Session expired' });
    return;
  }
  next();
}

export function createApiApp() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const store = ensureStore();
    const configured = Boolean(envPasscode) || Boolean(store.adminCredential);
    res.json({ configured });
  });

  app.post('/api/admin/setup', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode) {
      res.status(409).json({ error: 'Admin passcode is already configured by environment' });
      return;
    }
    const store = ensureStore();
    if (store.adminCredential) {
      res.status(409).json({ error: 'Admin passcode has already been claimed' });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 4 || passcode.length > 64) {
      res.status(400).json({ error: 'Passcode must be between 4 and 64 characters' });
      return;
    }

    store.adminCredential = hashPasscode(passcode);
    writeStore(store);

    const token = issueSessionToken(store);
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Passcode required' });
      return;
    }

    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const store = ensureStore();

    let authorized = false;
    if (envPasscode) {
      authorized = verifyPasscodeMatch(passcode, envPasscode);
    } else if (store.adminCredential) {
      authorized = verifyStoredCredential(passcode, store.adminCredential);
    } else {
      res.status(412).json({ error: 'Admin passcode not set yet' });
      return;
    }

    if (!authorized) {
      res.status(401).json({ error: 'Invalid passcode' });
      return;
    }

    const token = issueSessionToken(store);
    res.json({ token });
  });

  app.post('/api/admin/logout', (req, res) => {
    const authHeader = req.headers.authorization || '';
    if (authHeader.startsWith('Bearer ')) {
      revokedTokens.add(authHeader.slice(7).trim());
    }
    res.json({ ok: true });
  });

  app.post('/api/orders', (req, res) => {
    const body = req.body || {};
    const fulfillmentType = body.fulfillmentType === 'pickup' ? 'pickup' : 'delivery';
    const customerName =
      typeof body.customerName === 'string' ? body.customerName.trim().slice(0, 80) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 32) : '';
    const district = typeof body.district === 'string' ? body.district.trim().slice(0, 80) : '';
    const address = typeof body.address === 'string' ? body.address.trim().slice(0, 200) : '';
    const note = typeof body.note === 'string' ? body.note.trim().slice(0, 240) : '';
    const paymentMethod =
      body.paymentMethod === 'card' || body.paymentMethod === 'payme' ? body.paymentMethod : 'cash';

    if (customerName.length < 2 || phone.replace(/\s+/g, '').length < 9) {
      res.status(400).json({ error: 'Valid name and phone number required' });
      return;
    }
    if (fulfillmentType === 'delivery' && address.length < 3) {
      res.status(400).json({ error: 'Delivery address required' });
      return;
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const verifiedItems: StoredOrderItem[] = [];
    for (const entry of rawItems) {
      const variantId = typeof entry?.variantId === 'string' ? entry.variantId : '';
      const qty = Number(entry?.quantity);
      const spec = CANONICAL_PRICES[variantId];
      if (!spec || !Number.isInteger(qty) || qty < 1 || qty > 50) {
        continue;
      }
      verifiedItems.push({
        variantId,
        quantity: qty,
        unitPrice: spec.price,
        label: { uz: spec.labelUz, ru: spec.labelRu, en: spec.labelEn },
      });
    }

    if (verifiedItems.length === 0) {
      res.status(400).json({ error: 'At least one valid order item is required' });
      return;
    }

    const subtotal = verifiedItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const deliveryFee =
      fulfillmentType === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : STANDARD_DELIVERY_FEE;
    const total = subtotal + deliveryFee;

    let coordinates: { lat: number; lon: number } | undefined;
    if (
      typeof body.coordinates?.lat === 'number' &&
      typeof body.coordinates?.lon === 'number' &&
      Number.isFinite(body.coordinates.lat) &&
      Number.isFinite(body.coordinates.lon)
    ) {
      coordinates = {
        lat: Number(body.coordinates.lat.toFixed(6)),
        lon: Number(body.coordinates.lon.toFixed(6)),
      };
    }

    const store = ensureStore();
    const orderNumber = String(1042 + store.orders.length + Math.floor(Math.random() * 9));
    const newOrder: StoredOrder = {
      id: crypto.randomUUID(),
      orderNumber,
      fulfillmentType,
      customerName,
      phone,
      district,
      address,
      coordinates,
      yandexLink: sanitizeYandexUrl(body.yandexLink),
      paymentMethod,
      note: note || undefined,
      items: verifiedItems,
      subtotal,
      deliveryFee,
      total,
      status: 'new',
      createdAt: Date.now(),
    };

    store.orders.unshift(newOrder);
    writeStore(store);

    res.status(201).json({ order: newOrder });
  });

  app.get('/api/orders', requireAdminAuth, (_req, res) => {
    const store = ensureStore();
    res.json({ orders: store.orders });
  });

  app.patch('/api/orders/:id', requireAdminAuth, (req, res) => {
    const orderId = req.params.id;
    const nextStatus = req.body?.status;
    if (!VALID_STATUSES.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid order status' });
      return;
    }

    const store = ensureStore();
    const target = store.orders.find((o) => o.id === orderId);
    if (!target) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    target.status = nextStatus;
    writeStore(store);
    res.json({ order: target });
  });

  app.delete('/api/orders/:id', requireAdminAuth, (req, res) => {
    const orderId = req.params.id;
    const store = ensureStore();
    const before = store.orders.length;
    store.orders = store.orders.filter((o) => o.id !== orderId);
    if (store.orders.length === before) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }
    writeStore(store);
    res.json({ ok: true });
  });

  return app;
}

const app = createApiApp();

async function startStandaloneServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ELOSH server running on http://0.0.0.0:${PORT}`);
  });
}

if (!IS_VERCEL) {
  startStandaloneServer();
}

export default app;
