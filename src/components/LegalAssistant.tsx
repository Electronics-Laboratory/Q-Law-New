import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, Cpu, User, Bot, Loader2, X } from "lucide-react";
import { useLanguage } from "../i18n";

interface Message {
  role: "user" | "bot";
  content: string;
}

export const LegalAssistant = () => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: t('chat_welcome') }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, language }),
      });

      const data = await response.json();
      setMessages(prev => [...prev, { role: "bot", content: data.text || "Protocol failure: Could not retrieve analysis." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "bot", content: "Communication error with the Quantum Node. Please retry." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px]">
      <div className="flex items-center gap-3 p-4 border-b border-white/5 bg-white/5">
        <div className="w-8 h-8 rounded-lg bg-brand-cyan/20 flex items-center justify-center border border-brand-cyan/30">
          <Cpu className="w-4 h-4 text-brand-cyan" />
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Legal AI Assistant</h3>
          <span className="text-[8px] font-mono text-brand-cyan uppercase animate-pulse">Status: ONLINE</span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10"
      >
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                msg.role === 'user' ? 'bg-slate-800 border-slate-700' : 'bg-brand-cyan/10 border-brand-cyan/20'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-brand-cyan" />}
              </div>
              <div className={`p-3 rounded-2xl text-sm max-w-[80%] ${
                msg.role === 'user' ? 'bg-slate-800 text-slate-100' : 'glass text-slate-300'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-brand-cyan animate-spin" />
             </div>
             <div className="p-3 glass rounded-2xl text-sm italic text-slate-500">
               {t('chat_loading')}
             </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-white/5 bg-black/40">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('chat_placeholder')}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:border-brand-cyan/50 text-sm font-mono transition-all"
          />
          <button 
            type="submit"
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-cyan hover:bg-brand-cyan/10 rounded-lg transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
