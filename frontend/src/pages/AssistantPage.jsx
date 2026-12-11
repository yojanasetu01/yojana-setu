import React, { useEffect, useState } from 'react';
import { Bot, Send, PlusCircle, Trash2, ExternalLink, MessageSquare } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

const SAMPLE_PROMPTS = [
  'मला कोणत्या सरकारी योजना मिळू शकतात?',
  'शेतकऱ्यांसाठी कोणत्या योजना आहेत?',
  'माझे उत्पन्न १ लाख रुपये आहे, मला कोणत्या योजना मिळू शकतात?',
  'छात्रवृत्ति के लिए कौन से दस्तावेज चाहिए?',
  'Which government schemes am I eligible for?'
];

export default function AssistantPage() {
  const { lang, t } = useLanguage();
  const { addToast } = useToast();

  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const loadConversations = async () => {
    try {
      const data = await apiRequest('/chatbot/conversations');
      setConversations(data.conversations || []);
    } catch {
      // ignore initial
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  const selectConversation = async (convId) => {
    setActiveConvId(convId);
    try {
      const data = await apiRequest(`/chatbot/conversations/${convId}`);
      setMessages(data.messages || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const startNewChat = () => {
    setActiveConvId(null);
    setMessages([]);
  };

  const handleDeleteConv = async (convId) => {
    try {
      await apiRequest(`/chatbot/conversations/${convId}`, { method: 'DELETE' });
      setConversations((p) => p.filter((c) => c.id !== convId));
      if (activeConvId === convId) startNewChat();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const sendMessage = async (textOverride = null) => {
    const text = (textOverride ?? input).trim();
    if (!text) return;

    setInput('');
    setMessages((prev) => [...prev, { id: `tmp-${Date.now()}`, sender: 'user', message_text: text }]);
    setSending(true);

    try {
      const res = await apiRequest('/chatbot/ask', {
        method: 'POST',
        body: { conversation_id: activeConvId, message: text, preferred_lang: lang }
      });
      if (!activeConvId && res.conversation_id) {
        setActiveConvId(res.conversation_id);
        loadConversations();
      }
      setMessages((prev) => [
        ...prev,
        {
          id: res.bot_message?.id || `bot-${Date.now()}`,
          sender: 'bot',
          message_text: res.reply,
          sources: res.sources || [],
          follow_up_questions: res.follow_up_questions || []
        }
      ]);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
      {/* History Sidebar */}
      <aside className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 h-fit">
        <button
          onClick={startNewChat}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold"
        >
          <PlusCircle className="w-4 h-4" /> {t('chatbot.newChat')}
        </button>

        <div className="text-xs font-bold uppercase text-slate-400 pt-2">{t('chatbot.history')}</div>
        <div className="space-y-1.5 max-h-80 overflow-y-auto">
          {conversations.map((c) => (
            <div
              key={c.id}
              className={`flex items-center justify-between gap-2 p-2.5 rounded-xl text-xs cursor-pointer ${
                activeConvId === c.id ? 'bg-blue-50 text-brand-700 dark:bg-slate-800 dark:text-blue-300 font-semibold' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div onClick={() => selectConversation(c.id)} className="flex items-center gap-2 truncate flex-1">
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{c.title}</span>
              </div>
              <button onClick={() => handleDeleteConv(c.id)} className="text-slate-400 hover:text-red-500">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Chat Area */}
      <section className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[72vh] shadow-sm">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-slate-800 text-brand-600 flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-base">{t('chatbot.title')}</h1>
            <p className="text-xs text-slate-500">{t('chatbot.subtitle')}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="space-y-3 py-6">
              <p className="text-xs font-semibold text-slate-500 text-center">Try asking in Marathi, Hindi, or English:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {SAMPLE_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => sendMessage(p)}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 text-xs font-medium text-left transition"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                }`}
              >
                {m.message_text}

                {m.sources?.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-slate-300/60 dark:border-slate-700 space-y-1">
                    <div className="text-[11px] font-bold uppercase text-slate-500">{t('chatbot.officialSources')}</div>
                    {m.sources.map((src, i) => (
                      <a
                        key={i}
                        href={src.official_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-brand-600 dark:text-blue-400 hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" /> {src.scheme_name} (Verified {src.last_verified_date})
                      </a>
                    ))}
                  </div>
                )}

                {m.follow_up_questions?.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-300/60 dark:border-slate-700 text-xs text-amber-700 dark:text-amber-300">
                    {m.follow_up_questions.map((q, idx) => <div key={idx}>• {q}</div>)}
                  </div>
                )}
              </div>
            </div>
          ))}
          {sending && <div className="text-xs text-slate-400 animate-pulse">Searching verified government schemes...</div>}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
          className="p-3 border-t border-slate-200 dark:border-slate-800 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('chatbot.placeholder')}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button
            type="submit"
            disabled={sending}
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" /> {t('chatbot.send')}
          </button>
        </form>
      </section>
    </div>
  );
}
