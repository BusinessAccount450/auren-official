import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_DIVISIONS = new Set([
  'AUREN Digital',
  'AUREN Studio',
  'AUREN Wear',
  'General Enquiry',
]);

interface EnquiryRecord {
  referenceId: string;
  name: string;
  email: string;
  company: string;
  division: string;
  message: string;
  submittedAt: string;
}

// In-memory rate-limit store (per IP, sliding 10-minute window, max 8 submissions)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  // Strip control characters except newlines/tabs, then trim
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 254) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

async function persistEnquiry(record: EnquiryRecord): Promise<void> {
  const storageDir = path.resolve(__dirname, 'data');
  const storageFile = path.resolve(storageDir, 'enquiries.ndjson');
  if (!storageFile.startsWith(storageDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  await fs.mkdir(storageDir, { recursive: true });
  await fs.appendFile(storageFile, JSON.stringify(record) + '\n', 'utf8');
}

async function createServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);

  // Baseline security headers (preserve iframe embedding compatibility)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=()'
    );
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many enquiries submitted recently. Please wait a few minutes or contact us directly by email.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid enquiry payload.' });
      return;
    }

    // Honeypot check to silently filter automated bots
    const websiteTrap = sanitizeText(
      (body as Record<string, unknown>).website,
      100
    );
    if (websiteTrap.length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: 'AUR-REQ',
        submittedAt: new Date().toISOString(),
      });
      return;
    }

    const name = sanitizeText((body as Record<string, unknown>).name, 120);
    const email = sanitizeText(
      (body as Record<string, unknown>).email,
      254
    ).toLowerCase();
    const company = sanitizeText(
      (body as Record<string, unknown>).company,
      140
    );
    const divisionRaw = sanitizeText(
      (body as Record<string, unknown>).division,
      60
    );
    const message = sanitizeText(
      (body as Record<string, unknown>).message,
      2400
    );

    if (name.length < 2) {
      res.status(400).json({
        error: 'Please enter your full name (at least 2 characters).',
      });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({
        error: 'Please provide a valid email address.',
      });
      return;
    }

    const division = ALLOWED_DIVISIONS.has(divisionRaw)
      ? divisionRaw
      : 'General Enquiry';

    if (message.length < 10) {
      res.status(400).json({
        error: 'Please include a brief project or enquiry summary (at least 10 characters).',
      });
      return;
    }

    const referenceId = `AUR-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const record: EnquiryRecord = {
      referenceId,
      name,
      email,
      company,
      division,
      message,
      submittedAt,
    };

    try {
      await persistEnquiry(record);
    } catch {
      // If disk storage is read-only, log minimal non-PII confirmation cleanly
      console.info(
        `[AUREN Enquiry] Received ${referenceId} for ${division} at ${submittedAt}`
      );
    }

    res.status(201).json({
      ok: true,
      referenceId,
      division,
      submittedAt,
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.info(`AUREN studio server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((error) => {
  console.error('Failed to start AUREN server:', error);
  process.exit(1);
});
