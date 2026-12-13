import { motion } from "motion/react";
import { Scale, Atom, Shield, BookOpen, Cpu, Globe, ChevronDown } from "lucide-react";
import { useLanguage, Language } from "../i18n";

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();

  const languages: { code: Language; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
    { code: "hr", label: "HR" },
    { code: "bs", label: "BS" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-cyan/20 rounded-lg flex items-center justify-center border border-brand-cyan/30">
            <Scale className="text-brand-cyan w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter uppercase whitespace-nowrap">
            Q-Law <span className="text-brand-cyan">Inc.</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#research" className="hover:text-brand-cyan transition-colors uppercase tracking-widest">{t('nav_research')}</a>
          <a href="#capabilities" className="hover:text-brand-cyan transition-colors uppercase tracking-widest">{t('nav_capabilities')}</a>
          <a href="#about" className="hover:text-brand-cyan transition-colors uppercase tracking-widest">{t('nav_about')}</a>
          
          <div className="relative group flex items-center gap-2 px-3 py-1 glass rounded-md border-white/10 hover:border-brand-cyan/30 cursor-pointer transition-colors">
            <Globe className="w-3.5 h-3.5 text-brand-cyan" />
            <span className="text-[10px] font-bold text-white uppercase">{languages.find(l => l.code === language)?.label}</span>
            <ChevronDown className="w-3 h-3" />
            <div className="absolute top-full right-0 mt-2 w-24 glass rounded-xl border-white/10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all overflow-hidden">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`w-full text-left px-4 py-3 text-[10px] font-bold tracking-widest hover:bg-brand-cyan/10 transition-colors ${language === l.code ? 'text-brand-cyan' : 'text-slate-400'}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <button className="px-5 py-2 glass rounded-full text-brand-cyan border-brand-cyan/20 hover:border-brand-cyan/50 transition-all uppercase tracking-widest text-xs font-bold">
            {t('nav_portal')}
          </button>
        </div>
      </div>
    </nav>
  );
};

export const Hero = () => {
  const { t } = useLanguage();
  return (
    <section className="relative min-h-screen pt-32 flex flex-col items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 technical-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-5xl">
         <div className="absolute top-0 w-full aspect-square bg-brand-blue/10 blur-[120px] rounded-full animate-pulse" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
          <Atom className="w-3 h-3" />
          {t('hero_badge')}
        </div>
        <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-[0.95] tracking-tighter">
          {t('hero_title_1')} <span className="text-gradient">{t('hero_title_gradient')}</span> <br />
          {t('hero_title_2')}
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          {t('hero_desc')}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-brand-cyan text-brand-depth font-bold rounded-lg hover:bg-white transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2">
            {t('hero_btn_labs')}
          </button>
          <button className="w-full sm:w-auto px-8 py-4 glass text-white font-bold rounded-lg hover:bg-white/10 transition-all uppercase tracking-widest text-sm border-white/10">
            {t('hero_btn_pubs')}
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute bottom-10 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">{t('hero_scroll')}</span>
        <div className="w-px h-20 bg-gradient-to-b from-brand-cyan/50 to-transparent" />
      </motion.div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, label }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 glass rounded-2xl flex flex-col gap-6 relative group overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-4xl group-hover:opacity-20 transition-opacity">
      {label}
    </div>
    <div className="w-12 h-12 bg-brand-cyan/10 rounded-lg flex items-center justify-center border border-brand-cyan/20">
      <Icon className="text-brand-cyan w-6 h-6" />
    </div>
    <div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
      <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase">Status: ACTIVE_LAB</span>
      <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_8px_#22d3ee]" />
    </div>
  </motion.div>
);

export const Capabilities = () => {
  const { t } = useLanguage();
  return (
    <section id="capabilities" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-end mb-24">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">{t('cap_title')} <br /><span className="text-slate-500">{t('cap_subtitle')}</span></h2>
            <p className="text-slate-400 text-lg max-w-xl">
              {t('cap_desc')}
            </p>
          </div>
          <div className="flex justify-end hidden md:flex">
            <div className="text-right">
              <div className="text-5xl font-mono text-brand-cyan mb-2">04</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{t('cap_divisions')}</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={Cpu}
            label="01"
            title={t('feat_1_title')}
            description={t('feat_1_desc')}
          />
          <FeatureCard 
            icon={Shield}
            label="02"
            title={t('feat_2_title')}
            description={t('feat_2_desc')}
          />
          <FeatureCard 
            icon={Globe}
            label="03"
            title={t('feat_3_title')}
            description={t('feat_3_desc')}
          />
          <FeatureCard 
            icon={BookOpen}
            label="04"
            title={t('feat_4_title')}
            description={t('feat_4_desc')}
          />
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="py-20 px-6 border-t border-white/5 relative bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-6">
              <Scale className="text-brand-cyan w-8 h-8" />
              <span className="font-display font-bold text-xl tracking-tighter uppercase whitespace-nowrap">Q-Law <span className="text-brand-cyan">Inc.</span></span>
            </div>
            <p className="text-brand-cyan font-mono text-[10px] uppercase tracking-widest mb-4">Q-Law.us</p>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('footer_desc')}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">Institute</h4>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Research Labs</a>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Publications</a>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Fellowship</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">Legal</h4>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Code of Conduct</a>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Governance</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">Connect</h4>
              <a href="mailto:info@q-law.us" className="text-sm text-slate-400 hover:text-white transition-colors">info@q-law.us</a>
              <a href="mailto:om@q-law.us" className="text-sm text-slate-400 hover:text-white transition-colors">om@q-law.us</a>
              <a href="mailto:judge@q-law.us" className="text-sm text-slate-400 hover:text-white transition-colors">judge@q-law.us</a>
              <a href="mailto:zdenko.eterovic@q-law.us" className="text-sm text-slate-400 hover:text-white transition-colors">zdenko.eterovic@q-law.us</a>
              <a href="mailto:db@q-law.us" className="text-sm text-slate-400 hover:text-white transition-colors">db@q-law.us</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-10 border-t border-white/5">
          <p className="text-slate-500 text-[10px] uppercase font-mono tracking-widest uppercase">
            © 2026 Q-Law Inc. Corporation. All rights reserved.
          </p>
          <p className="text-slate-500 text-[10px] uppercase font-mono tracking-widest uppercase">
            Encoded for post-quantum persistence.
          </p>
        </div>
      </div>
    </footer>
  );
};
