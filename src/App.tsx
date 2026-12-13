/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, Capabilities, Footer } from "./components/Navigation";
import { ResearchPortal } from "./components/ResearchPortal";
import { useLanguage } from "./i18n";

export default function App() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-brand-depth selection:bg-brand-cyan selection:text-brand-depth">
      <Navbar />
      <Hero />
      <Capabilities />
      <ResearchPortal />
      <section id="about" className="py-32 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
              {t('about_badge')}
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1]">
              {t('about_title_1')} <span className="text-slate-500">{t('about_title_gray')}</span> <br />
              {t('about_title_2')}
            </h2>
            <div className="space-y-6 text-slate-400 text-lg font-light leading-relaxed">
              <p>
                {t('about_p1')}
              </p>
              <p>
                {t('about_p2')}
              </p>
            </div>
            <div className="mt-12 flex gap-12">
              <div>
                <div className="text-3xl font-display font-bold text-white">40+</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">{t('about_stat_fellows')}</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">12</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">{t('about_stat_labs')}</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">∞</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">{t('about_stat_ethics')}</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] glass rounded-3xl overflow-hidden relative border-white/10 group">
              <img 
                src="https://picsum.photos/seed/quantum/1000/750?grayscale" 
                alt="Quantum Research Lab" 
                className="w-full h-full object-cover opacity-50 contrast-125 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-depth via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <div className="text-[10px] font-mono text-brand-cyan uppercase tracking-[0.2em] mb-2 font-bold">{t('about_lab_view')}</div>
                <div className="text-xl font-bold">{t('about_lab_name')}</div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 glass rounded-full flex items-center justify-center p-6 border-brand-cyan/20 animate-spin-slow">
               <div className="w-full h-full border-2 border-dashed border-brand-cyan/30 rounded-full flex items-center justify-center text-[8px] font-mono font-bold text-brand-cyan text-center uppercase leading-tight">
                 {t('about_secure')}
               </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

