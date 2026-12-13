import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Send, Search, Zap, MessageSquare } from "lucide-react";
import { useLanguage } from "../i18n";
import { LegalAssistant } from "./LegalAssistant";

export const ResearchPortal = () => {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<null | string>(null);
  const [activeTab, setActiveTab] = useState<'analyzer' | 'assistant'>('analyzer');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsSearching(true);
    setResult(null);

    // Simulate AI Research Processing
    setTimeout(() => {
      setResult(`Quantum-Legal analysis complete for entity: "${query}". \n\nFound 12 overlapping jurisdictional protocols. Primary conflict detected in Sector 7G. Recommended action: Deploy smart-consensus contract v2.4.`);
      setIsSearching(false);
    }, 2000);
  };

  return (
    <section id="portal" className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-brand-depth to-transparent" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            <Zap className="w-3 h-3" />
            {t('portal_badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('portal_title')} <span className="text-slate-500">{t('portal_subtitle')}</span></h2>
          <p className="text-slate-400">{t('portal_desc')}</p>
        </div>

        <div className="glass rounded-3xl border-white/5 relative overflow-hidden flex flex-col">
          <div className="flex border-b border-white/5 bg-white/5">
            <button 
              onClick={() => setActiveTab('analyzer')}
              className={`flex-1 py-4 text-[10px] uppercase font-bold tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${activeTab === 'analyzer' ? 'text-brand-cyan bg-brand-cyan/5 border-b-2 border-brand-cyan' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <Search className="w-3 h-3" />
              Protocol Analyzer
            </button>
            <button 
              onClick={() => setActiveTab('assistant')}
              className={`flex-1 py-4 text-[10px] uppercase font-bold tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${activeTab === 'assistant' ? 'text-brand-cyan bg-brand-cyan/5 border-b-2 border-brand-cyan' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <MessageSquare className="w-3 h-3" />
              AI Assistant
            </button>
          </div>

          <div className="p-8 md:p-12 relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/5 blur-[80px] rounded-full" />
            
            <AnimatePresence mode="wait">
              {activeTab === 'analyzer' ? (
                <motion.div
                  key="analyzer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <form onSubmit={handleSearch} className="relative flex flex-col md:flex-row gap-4 mb-10">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                      <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t('portal_input')}
                        className="w-full pl-12 pr-4 py-4 bg-white/5 rounded-xl border border-white/10 focus:border-brand-cyan/50 focus:outline-none transition-all font-mono text-sm"
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={isSearching}
                      className="px-8 py-4 bg-brand-cyan text-brand-depth font-bold rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      <Terminal className="w-4 h-4" />
                      {isSearching ? t('portal_analyzing') : t('portal_btn')}
                    </button>
                  </form>

                  <AnimatePresence mode="wait">
                    {isSearching ? (
                      <motion.div 
                        key="searching"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-12 gap-6"
                      >
                        <div className="w-16 h-1 w-full max-w-xs bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            className="w-full h-full bg-brand-cyan"
                          />
                        </div>
                        <p className="text-xs font-mono text-brand-cyan animate-pulse tracking-widest uppercase">
                          {t('portal_processing')}
                        </p>
                      </motion.div>
                    ) : result ? (
                      <motion.div 
                        key="result"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-brand-cyan/5 border border-brand-cyan/20 rounded-2xl p-6 font-mono text-sm"
                      >
                        <div className="flex items-center gap-3 mb-4 text-brand-cyan">
                          <Zap className="w-4 h-4" />
                          <span className="text-[10px] uppercase font-bold tracking-widest">Analysis Result: SUCCESS</span>
                        </div>
                        <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
                          {result}
                        </p>
                        <div className="mt-6 pt-4 border-t border-brand-cyan/10 flex justify-between text-[10px] text-slate-500">
                          <span>LATENCY: 1.2ms</span>
                          <span>CONFIDENCE: 98.4%</span>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-center py-12 border border-dashed border-white/5 rounded-2xl">
                        <p className="text-slate-600 text-sm italic font-light">
                          {t('portal_ready')}
                        </p>
                      </div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  key="assistant"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <LegalAssistant />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
