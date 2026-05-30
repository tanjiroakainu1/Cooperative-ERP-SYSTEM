/**
 * CoopPilot smoke test — validates env vars and the shared core handler.
 * Usage: node scripts/test-cooppilot.mjs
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
    /* .env optional when vars already exported */
  }
}

loadEnvFile();

const { proxyCoopPilotChat, readCoopPilotEnv } = await import(
  pathToFileURL(resolve(root, 'api/_lib/cooppilot-core.ts')).href
);

const env = readCoopPilotEnv();
console.log('Model:', env.model);
console.log('API key configured:', env.apiKey ? 'yes' : 'NO — set OPENROUTER_API_KEY');

const systemMsg = {
  role: 'system',
  content:
    'You are CoopPilot for Cooperative Management System. NEVER mention OpenRouter. Demo login: loanofficer / password.',
};

const tests = [
  { label: 'CoopMS', content: 'What username logs in as Loan Officer in the demo?' },
  { label: 'General knowledge', content: 'What is a cooperative in one sentence?' },
];

let passed = 0;

for (const t of tests) {
  process.stdout.write(`\n[${t.label}] ${t.content}\n→ `);
  const result = await proxyCoopPilotChat(
    [{ ...systemMsg }, { role: 'user', content: t.content }],
    env,
  );

  if (result.status !== 200) {
    console.log(`FAIL (${result.status}): ${result.body}`);
    continue;
  }

  const data = JSON.parse(result.body);
  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    console.log('FAIL: empty reply');
    continue;
  }

  console.log(reply.slice(0, 200) + (reply.length > 200 ? '…' : ''));
  passed++;
}

console.log(`\n${passed}/${tests.length} tests passed.`);
process.exit(passed === tests.length && env.apiKey ? 0 : 1);
