/**
 * Simulates the Vercel /api/cooppilot/chat serverless handler locally.
 * Usage: npx tsx scripts/test-vercel-api.mjs
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function loadEnvFile() {
  try {
    const raw = readFileSync(resolve(root, '.env'), 'utf8');
    for (const line of raw.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim();
      if (!process.env[key]) process.env[key] = val;
    }
  } catch {
    /* optional */
  }
}

loadEnvFile();

const handler = (await import(pathToFileURL(resolve(root, 'api/cooppilot/chat.ts')).href)).default;

function mockRes() {
  let statusCode = 200;
  let body = '';
  const headers = {};
  return {
    setHeader(name, value) {
      headers[name] = value;
      return this;
    },
    status(code) {
      statusCode = code;
      return this;
    },
    end(payload = '') {
      body = payload;
      return { statusCode, body, headers };
    },
    get result() {
      return { statusCode, body, headers };
    },
  };
}

const req = {
  method: 'POST',
  body: {
    messages: [
      {
        role: 'system',
        content: 'You are CoopPilot. NEVER mention OpenRouter. Answer briefly.',
      },
      { role: 'user', content: 'What is 2+2? Reply with just the number.' },
    ],
  },
};

const res = mockRes();
await handler(req, res);
const { statusCode, body } = res.result;

console.log('Vercel handler status:', statusCode);

if (statusCode !== 200) {
  console.error('FAIL:', body);
  process.exit(1);
}

const data = JSON.parse(body);
const reply = data.choices?.[0]?.message?.content?.trim();
console.log('Reply:', reply);

if (!reply) {
  console.error('FAIL: empty reply');
  process.exit(1);
}

console.log('Vercel API handler OK');
