import { FormEvent, useMemo, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, Sparkles, X, Trash2, Minimize2 } from 'lucide-react';
import { useSessionUser } from '@/context/DataContext';
import { ROLES } from '@/lib/constants';
import { sendCoopPilotMessage, type ChatMessage } from '@/lib/chatApi';
import { buildSystemPrompt } from '@/lib/chatSystemPrompt';
import { CHAT_QUICK_QUESTIONS, getChatAudience } from '@/lib/chatQuickQuestions';

interface UiMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function AiChatbot() {
  const user = useSessionUser();
  const audience = getChatAudience(user?.role ?? null);
  const roleLabel = user ? ROLES[user.role].label : 'Guest / Visitor';
  const quickQuestions = CHAT_QUICK_QUESTIONS[audience];

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: user
        ? `Hi ${user.fullName.split(' ')[0]}! I'm CoopPilot — your ${roleLabel} assistant. Ask me anything about CoopMS or the world outside. Pick a quick question below or type your own!`
        : "Hi! I'm CoopPilot — your guide to CoopMS and the world beyond. Ask about login, roles, loans, savings, science, daily life, or anything else!",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);
  const systemPrompt = useMemo(
    () => buildSystemPrompt(roleLabel, user?.fullName),
    [roleLabel, user?.fullName],
  );

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
    });
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError('');
    setInput('');
    const userMsg: UiMessage = { id: `u-${Date.now()}`, role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    scrollToBottom();
    setLoading(true);

    try {
      const apiMessages: ChatMessage[] = [
        { role: 'system', content: systemPrompt },
        ...messages.filter((m) => m.id !== 'welcome').map((m) => ({ role: m.role, content: m.content })),
        { role: 'user', content: trimmed },
      ];

      const reply = await sendCoopPilotMessage(apiMessages);
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', content: reply }]);
      scrollToBottom();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: user
          ? `Chat cleared! How can I help you as ${roleLabel} today?`
          : 'Chat cleared! How can I help you explore CoopMS?',
      },
    ]);
    setError('');
  };

  return (
    <div className="cooppilot-root fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div className="cooppilot-panel flex max-h-[min(85vh,640px)] w-[min(calc(100vw-2rem),400px)] flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-candy-lg ring-1 ring-orange-100">
          {/* Header */}
          <div className="cooppilot-header flex shrink-0 items-center justify-between gap-2 bg-candy-gradient px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <Bot className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-sm font-extrabold tracking-wide">
                  <Sparkles className="h-3.5 w-3.5" /> CoopPilot AI
                </p>
                <p className="truncate text-[10px] text-orange-100/90">{roleLabel} assistant · Ask anything</p>
              </div>
            </div>
            <div className="flex shrink-0 gap-1">
              <button type="button" onClick={clearChat} aria-label="Clear chat" className="rounded-lg p-2 hover:bg-white/15">
                <Trash2 className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Minimize" className="rounded-lg p-2 hover:bg-white/15">
                <Minimize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick questions */}
          <div className="shrink-0 border-b border-orange-100 bg-orange-50/80 px-3 py-2.5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-coop/70">Quick questions</p>
            <div className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendMessage(q)}
                  className="rounded-full border border-orange-200/80 bg-white px-2.5 py-1 text-left text-[10px] font-medium text-coop-dark transition hover:border-coop hover:bg-orange-50 disabled:opacity-50 sm:text-xs"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div ref={listRef} className="cooppilot-messages min-h-0 flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-orange-50/50 to-white p-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                    m.role === 'user'
                      ? 'rounded-br-md bg-candy-gradient font-medium text-white'
                      : 'rounded-bl-md border border-orange-100 bg-white text-slate-700'
                  }`}
                >
                  {m.role === 'assistant' && (
                    <span className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-coop">
                      <Bot className="h-3 w-3" /> CoopPilot
                    </span>
                  )}
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-orange-100 bg-white px-4 py-3 shadow-sm">
                  <div className="cooppilot-typing flex gap-1">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="shrink-0 border-t border-red-100 bg-red-50 px-4 py-2 text-xs text-red-600">{error}</div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="shrink-0 border-t border-orange-100 bg-white p-3">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask CoopPilot anything..."
                disabled={loading}
                className="form-input min-h-[44px] flex-1 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-candy-gradient text-white shadow-candy transition hover:brightness-110 disabled:opacity-40"
                aria-label="Send message"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close CoopPilot' : 'Open CoopPilot AI chat'}
        className={`cooppilot-launcher group flex items-center gap-2 rounded-full shadow-candy-lg transition hover:scale-105 active:scale-95 ${
          open ? 'bg-white px-4 py-3 text-coop ring-2 ring-coop/30' : 'bg-candy-gradient px-5 py-4 text-white'
        }`}
      >
        {open ? (
          <>
            <X className="h-5 w-5" />
            <span className="text-sm font-bold">Close</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-6 w-6 animate-pulse" />
            <span className="hidden text-sm font-extrabold sm:inline">CoopPilot AI</span>
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-candy-mango text-[9px] font-black text-coop-dark ring-2 ring-white">
              AI
            </span>
          </>
        )}
      </button>
    </div>
  );
}
