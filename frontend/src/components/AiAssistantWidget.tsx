import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Loader2, Phone, Send, Sparkles, X } from 'lucide-react';
import { useEnquiryModal } from '../context/EnquiryContext';
import { COMPANY_INFO } from '../data/siteData';
import {
  sendAiChatMessage,
  type AiChatHistoryItem,
  type AiSuggestionItem,
} from '../lib/api';

interface ChatBubble {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestions?: AiSuggestionItem[];
  source?: 'gemini' | 'catalog-fallback';
  isError?: boolean;
}

const QUICK_PROMPTS = [
  'What machines do you offer?',
  'Show packaging products',
  'Available raw materials?',
  'How to contact you?',
];

const WELCOME_MESSAGE: ChatBubble = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hello! I am OM AI Assistant. Ask me about our thermoforming machinery, packaging products, raw materials, or contact details.',
};

export function AiAssistantWidget() {
  const { openProductEnquiry, openMachineryEnquiry } = useEnquiryModal();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatBubble[]>([WELCOME_MESSAGE]);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open, messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userBubble: ChatBubble = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };

    const history: AiChatHistoryItem[] = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-6)
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        text: m.text,
      }));

    setMessages((prev) => [...prev, userBubble]);
    setInput('');
    setLoading(true);

    const result = await sendAiChatMessage({ message: text, history });
    setLoading(false);

    if (!result.ok) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: result.error,
          isError: true,
        },
      ]);
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: result.reply,
        suggestions: result.suggestions,
        source: result.source,
      },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleSuggestionEnquire = (item: AiSuggestionItem) => {
    setOpen(false);
    if (item.type === 'machine') {
      openMachineryEnquiry(item.name);
    } else {
      openProductEnquiry(item.name);
    }
  };

  return (
    <>
      {/* Floating Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-label="OM AI Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[198px] sm:bottom-[216px] right-3 sm:right-5 z-50 w-[min(calc(100vw-24px),380px)] max-h-[min(68vh,500px)] flex flex-col rounded-sm border-2 border-gold bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-grad-navy-royal text-white px-4 py-3 flex items-center justify-between gap-3 border-b-2 border-gold shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-gold text-navy flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-headline text-sm font-bold leading-tight text-white truncate">
                    OM AI Assistant
                  </h2>
                  <p className="font-mono text-[10px] text-gold-light uppercase tracking-wider truncate">
                    Verified Product Help
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close OM AI Assistant"
                className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-primary-border bg-royal text-white hover:bg-gold hover:text-navy hover:border-gold transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#f8fafc]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-sm px-3 py-2 text-[13px] leading-[19px] whitespace-pre-line break-words ${
                      msg.role === 'user'
                        ? 'bg-navy text-white'
                        : msg.isError
                        ? 'bg-[#fef2f2] border border-[#fca5a5] text-[#7f1d1d]'
                        : 'bg-white border border-outline-variant text-navy shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="mt-2 w-full max-w-[92%] space-y-1.5">
                      {msg.suggestions.map((item) => (
                        <div
                          key={`${item.type}-${item.slug || item.name}`}
                          className="flex items-center justify-between gap-2 rounded-sm border border-outline-variant bg-white px-2.5 py-2"
                        >
                          <div className="min-w-0">
                            <p className="text-[12px] font-bold text-navy truncate">{item.name}</p>
                            <p className="text-[10.5px] text-on-surface-variant truncate">
                              {item.specifications}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSuggestionEnquire(item)}
                            className="shrink-0 px-2.5 py-1 rounded-sm bg-grad-gold text-navy font-label text-[10.5px] font-bold uppercase tracking-wide border border-gold-deep hover:brightness-105 transition-all"
                          >
                            Enquire
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-on-surface-variant px-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-royal" aria-hidden="true" />
                  <span>Thinking...</span>
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left text-[11px] font-medium px-2.5 py-1.5 rounded-sm border border-royal/30 bg-light-blue text-navy hover:border-gold hover:bg-accent-soft transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Footer Input + Direct Call Shortcut */}
            <div className="border-t border-outline-variant bg-white p-2.5 shrink-0 space-y-2">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={600}
                  placeholder="Ask about machines or products..."
                  disabled={loading}
                  aria-label="Ask OM AI Assistant"
                  className="flex-1 min-w-0 rounded-sm border border-outline-variant bg-white px-3 py-2 text-[13px] text-navy placeholder:text-outline focus:outline-none focus:border-royal focus:ring-1 focus:ring-royal disabled:bg-mist"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-grad-navy-royal text-gold-light border border-royal hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 transition-all"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
              <div className="flex items-center justify-between gap-2 px-0.5 text-[10.5px] text-on-surface-variant">
                <span className="truncate">Verified info only · No pricing estimates</span>
                <a
                  href={COMPANY_INFO.directCallHref}
                  className="inline-flex items-center gap-1 font-mono font-bold text-royal hover:text-navy whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3 h-3" aria-hidden="true" />
                  <span>{COMPANY_INFO.directCallDisplay}</span>
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button stacked neatly above Call & WhatsApp buttons */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close OM AI Assistant' : 'Open OM AI Assistant'}
        aria-expanded={open}
        title="OM AI Assistant"
        className="fixed bottom-[132px] sm:bottom-[150px] right-3 sm:right-5 z-40 inline-flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full border-2 border-gold bg-white text-navy shadow-lg hover:bg-light-blue hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 transition-all"
      >
        {open ? (
          <X className="h-5 w-5 sm:h-6 sm:w-6 text-navy" aria-hidden="true" />
        ) : (
          <Bot className="h-5 w-5 sm:h-6 sm:w-6 text-royal" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
