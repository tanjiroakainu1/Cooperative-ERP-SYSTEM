export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatCompletionResponse {
  choices?: { message?: { content?: string } }[];
  error?: string | { message?: string };
}

function errorFromPayload(data: ChatCompletionResponse, fallback: string): string {
  if (typeof data.error === 'string') return data.error;
  if (data.error?.message) return data.error.message;
  return fallback;
}

export async function sendCoopPilotMessage(messages: ChatMessage[]): Promise<string> {
  const res = await fetch('/api/cooppilot/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });

  const raw = await res.text();
  let data: ChatCompletionResponse;

  try {
    data = JSON.parse(raw) as ChatCompletionResponse;
  } catch {
    throw new Error(
      'CoopPilot is temporarily unavailable. Please try again in a moment.',
    );
  }

  if (!res.ok) {
    throw new Error(
      errorFromPayload(data, 'CoopPilot is temporarily unavailable. Please try again in a moment.'),
    );
  }

  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error('CoopPilot returned an empty response.');
  return reply;
}
