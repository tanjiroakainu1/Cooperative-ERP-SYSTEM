export interface ChatCompletionMessage {
  role: string;
  content: string;
}

export interface CoopPilotEnv {
  apiKey: string;
  model: string;
  referer?: string;
  title?: string;
}

export interface CoopPilotResult {
  status: number;
  body: string;
  contentType: string;
}

export function readCoopPilotEnv(overrides?: Partial<CoopPilotEnv>): CoopPilotEnv {
  const vercelUrl = process.env.VERCEL_URL;
  const defaultReferer = vercelUrl ? `https://${vercelUrl}` : 'http://localhost:5173';

  return {
    apiKey: overrides?.apiKey ?? process.env.OPENROUTER_API_KEY ?? '',
    model: overrides?.model ?? process.env.COOPPILOT_MODEL ?? 'openrouter/free',
    referer: overrides?.referer ?? process.env.COOPPILOT_REFERER ?? defaultReferer,
    title: overrides?.title ?? 'Cooperative Management System',
  };
}

export async function proxyCoopPilotChat(
  messages: ChatCompletionMessage[] | undefined,
  env: CoopPilotEnv,
): Promise<CoopPilotResult> {
  if (!env.apiKey) {
    return {
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        error:
          'CoopPilot is not configured. Set OPENROUTER_API_KEY in .env (local) or Vercel Project Settings → Environment Variables.',
      }),
    };
  }

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': env.referer ?? 'https://cooperative-management-system.vercel.app',
        'X-Title': env.title ?? 'Cooperative Management System',
      },
      body: JSON.stringify({
        model: env.model,
        messages: messages ?? [],
        max_tokens: 2048,
        temperature: 0.7,
      }),
    });

    const text = await upstream.text();

    if (!upstream.ok) {
      return {
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({
          error: 'CoopPilot is temporarily unavailable. Please try again in a moment.',
        }),
      };
    }

    return { status: 200, contentType: 'application/json', body: text };
  } catch {
    return {
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'CoopPilot could not process your request. Please try again.' }),
    };
  }
}
