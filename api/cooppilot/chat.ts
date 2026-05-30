import { proxyCoopPilotChat, readCoopPilotEnv } from '../../cooppilot-core';

type VercelRequest = {
  method?: string;
  body?: { messages?: { role: string; content: string }[] };
};

type VercelResponse = {
  setHeader: (name: string, value: string) => VercelResponse;
  status: (code: number) => VercelResponse;
  end: (body?: string) => void;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end('');
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Content-Type', 'application/json');
    res.status(405).end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const env = readCoopPilotEnv();
  const result = await proxyCoopPilotChat(req.body?.messages, env);

  res.setHeader('Content-Type', result.contentType);
  res.status(result.status).end(result.body);
}
