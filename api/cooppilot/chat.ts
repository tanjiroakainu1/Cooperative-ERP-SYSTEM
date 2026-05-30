import type { IncomingMessage } from 'http';
import { proxyCoopPilotChat, readCoopPilotEnv } from '../_lib/cooppilot-core';

export const config = {
  runtime: 'nodejs',
};

type VercelRequest = IncomingMessage & {
  method?: string;
  body?: unknown;
};

type VercelResponse = {
  setHeader: (name: string, value: string) => VercelResponse;
  status: (code: number) => VercelResponse;
  end: (body?: string) => void;
};

function readRawBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

async function parseMessages(req: VercelRequest): Promise<{ role: string; content: string }[]> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    const body = req.body as { messages?: { role: string; content: string }[] };
    return body.messages ?? [];
  }

  if (typeof req.body === 'string' && req.body.trim()) {
    const parsed = JSON.parse(req.body) as { messages?: { role: string; content: string }[] };
    return parsed.messages ?? [];
  }

  const raw = await readRawBody(req);
  if (!raw.trim()) return [];
  const parsed = JSON.parse(raw) as { messages?: { role: string; content: string }[] };
  return parsed.messages ?? [];
}

function sendJson(res: VercelResponse, status: number, payload: unknown) {
  res.setHeader('Content-Type', 'application/json');
  res.status(status).end(JSON.stringify(payload));
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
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

    res.setHeader('Content-Type', result.contentType);
    res.status(result.status).end(result.body);
  } catch {
    sendJson(res, 500, { error: 'CoopPilot could not process your request. Please try again.' });
  }
}
