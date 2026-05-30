import type { Connect, Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'http';
import { proxyCoopPilotChat, readCoopPilotEnv } from './api/_lib/cooppilot-core';

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => { data += chunk; });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, body: string, contentType = 'application/json') {
  res.statusCode = status;
  res.setHeader('Content-Type', contentType);
  res.end(body);
}

function cooppilotMiddleware(apiKey: string, model: string): Connect.NextHandleFunction {
  return async (req, res, next) => {
    if (!req.url?.startsWith('/api/cooppilot/chat')) return next();

    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.statusCode = 204;
      res.end();
      return;
    }

    if (req.method !== 'POST') {
      sendJson(res, 405, JSON.stringify({ error: 'Method not allowed' }));
      return;
    }

    try {
      const raw = await readBody(req);
      const parsed = JSON.parse(raw) as { messages?: { role: string; content: string }[] };
      const env = readCoopPilotEnv({ apiKey, model });
      const result = await proxyCoopPilotChat(parsed.messages, env);
      sendJson(res, result.status, result.body, result.contentType);
    } catch {
      sendJson(res, 500, JSON.stringify({ error: 'CoopPilot could not process your request. Please try again.' }));
    }
  };
}

export function cooppilotPlugin(apiKey: string, model: string): Plugin {
  const middleware = cooppilotMiddleware(apiKey, model);
  return {
    name: 'cooppilot-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
