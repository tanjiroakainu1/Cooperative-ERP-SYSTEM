export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatCompletionResponse {
  choices?: { message?: { content?: string } }[];
  error?: { message?: string };
}

export async function sendCoopPilotMessage(messages: ChatMessage[]): Promise<string> {
  const res = await fetch('/api/cooppilot/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });

  const data = (await res.json()) as ChatCompletionResponse;

  if (!res.ok) {
    throw new Error('CoopPilot is temporarily unavailable. Please try again in a moment.');
  }

  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error('CoopPilot returned an empty response.');
  return reply;
}
