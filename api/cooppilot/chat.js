/** CoopPilot serverless handler — self-contained for Vercel (no cross-file imports). */

function readCoopPilotEnv() {
  const vercelUrl = process.env.VERCEL_URL;
  const defaultReferer = vercelUrl ? `https://${vercelUrl}` : 'https://cooperative-erp-system.vercel.app';

  return {
    apiKey: process.env.OPENROUTER_API_KEY || '',
    model: process.env.COOPPILOT_MODEL || 'openrouter/free',
    referer: process.env.COOPPILOT_REFERER || defaultReferer,
    title: 'Cooperative Management System',
  };
}

async function proxyCoopPilotChat(messages, env) {
  if (!env.apiKey) {
    return {
      status: 503,
      body: JSON.stringify({
        error:
          'CoopPilot is not configured. Add OPENROUTER_API_KEY in Vercel Project Settings → Environment Variables, then redeploy.',
      }),
    };
  }

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': env.referer,
        'X-Title': env.title,
      },
      body: JSON.stringify({
        model: env.model,
        messages: messages || [],
        max_tokens: 2048,
        temperature: 0.7,
      }),
    });

    const text = await upstream.text();

    if (!upstream.ok) {
      return {
        status: 502,
        body: JSON.stringify({
          error: 'CoopPilot is temporarily unavailable. Please try again in a moment.',
        }),
      };
    }

    return { status: 200, body: text };
  } catch {
    return {
      status: 500,
      body: JSON.stringify({ error: 'CoopPilot could not process your request. Please try again.' }),
    };
  }
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

async function parseMessages(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body.messages || [];
  }

  if (typeof req.body === 'string' && req.body.trim()) {
    const parsed = JSON.parse(req.body);
    return parsed.messages || [];
  }

  const raw = await readRawBody(req);
  if (!raw.trim()) return [];
  const parsed = JSON.parse(raw);
  return parsed.messages || [];
}

function sendJson(res, status, payload) {
  res.setHeader('Content-Type', 'application/json');
  res.status(status).end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  try {
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.status(204).end('');
      return;
    }

    if (req.method !== 'POST') {
      sendJson(res, 405, { error: 'Method not allowed' });
      return;
    }

    const messages = await parseMessages(req);
    const env = readCoopPilotEnv();
    const result = await proxyCoopPilotChat(messages, env);

    res.setHeader('Content-Type', 'application/json');
    res.status(result.status).end(result.body);
  } catch {
    sendJson(res, 500, { error: 'CoopPilot could not process your request. Please try again.' });
  }
}
