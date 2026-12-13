
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'fr' | 'hr' | 'bs';

interface Translations {
  [key: string]: {
    [K in Language]: string;
  };
}

export const translations: Translations = {
  nav_research: { en: 'Research', fr: 'Recherche', hr: 'Istraživanje', bs: 'Istraživanje' },
  nav_capabilities: { en: 'Capabilities', fr: 'Capacités', hr: 'Mogućnosti', bs: 'Mogućnosti' },
  nav_about: { en: 'About', fr: 'À Propos', hr: 'O Nama', bs: 'O Nama' },
  nav_portal: { en: 'Portal Access', fr: 'Accès Portail', hr: 'Pristup Portalu', bs: 'Pristup Portalu' },
  
  hero_badge: { en: 'Quantum-Legal Research Frontiers', fr: 'Frontières de la Recherche Quantum-Légale', hr: 'Granice Kvantno-Pravnih Istraživanja', bs: 'Granice Kvantno-Pravnih Istraživanja' },
  hero_title_1: { en: 'Engineering the', fr: 'Ingénierie des', hr: 'Inženjering', bs: 'Inženjering' },
  hero_title_gradient: { en: 'Algorithmic', fr: 'Algorithmiques', hr: 'Algoritamskih', bs: 'Algoritamskih' },
  hero_title_2: { en: 'Foundations of Justice.', fr: 'Fondations de la Justice.', hr: 'Temelja Pravde.', bs: 'Temelja Pravde.' },
  hero_desc: { 
    en: 'Q-Law Inc. is a global research centre dedicated to the synthesis of quantum computing, computational legal theory, and autonomous governance.',
    fr: 'Q-Law Inc. est un centre de recherche mondial dédié à la synthèse de l\'informatique quantique, de la théorie juridique computationnelle et de la gouvernance autonome.',
    hr: 'Q-Law Inc. je globalni istraživački centar posvećen sintezi kvantnog računalstva, računalne pravne teorije i autonomnog upravljanja.',
    bs: 'Q-Law Inc. je globalni istraživački centar posvećen sintezi kvantnog računarstva, računske pravne teorije i autonomnog upravljanja.'
  },
  hero_btn_labs: { en: 'Explore Research Labs', fr: 'Explorer les Laboratoires', hr: 'Istražite Laboratorije', bs: 'Istražite Laboratorije' },
  hero_btn_pubs: { en: 'View Publications', fr: 'Voir les Publications', hr: 'Pogledajte Publikacije', bs: 'Pogledajte Publikacije' },
  hero_scroll: { en: 'Scroll to Explore', fr: 'Faites défiler pour explorer', hr: 'Pomaknite se dolje', bs: 'Pomjerite se dolje' },

  cap_title: { en: 'Core Capability', fr: 'Capacité Centrale', hr: 'Ključne', bs: 'Glavne' },
  cap_subtitle: { en: 'Matrix', fr: 'Matrice', hr: 'Mogućnosti', bs: 'Mogućnosti' },
  cap_desc: {
    en: 'We operate at the technical edge of legal engineering, developing protocols for a post-classical digital world.',
    fr: 'Nous opérons à la limite technique de l\'ingénierie juridique, développant des protocoles pour un monde numérique post-classique.',
    hr: 'Djelujemo na tehnološkom rubu pravnog inženjeringa, razvijajući protokole za post-klasični digitalni svijet.',
    bs: 'Djelujemo na tehnološkom rubu pravnog inženjeringa, razvijajući protokole za post-klasični digitalni svijet.'
  },
  cap_divisions: { en: 'Primary Research Divisions', fr: 'Divisions de Recherche Primaires', hr: 'Primarni Istraživački Odjeli', bs: 'Primarni Istraživački Odjeli' },

  feat_1_title: { en: 'Quantum-Legal Computation', fr: 'Calcul Quantum-Légal', hr: 'Kvantno-Pravno Računalstvo', bs: 'Kvantno-Pravno Računarstvo' },
  feat_1_desc: { en: 'Developing algorithms for high-speed legal resolution and smart contract verification.', fr: 'Développement d\'algorithmes pour la résolution juridique rapide et la vérification des contrats intelligents.', hr: 'Razvoj algoritama za brzo rješavanje pravnih pitanja i verifikaciju pametnih ugovora.', bs: 'Razvoj algoritama za brzo rješavanje pravnih pitanja i verifikaciju pametnih ugovora.' },
  feat_2_title: { en: 'Algorithmic Governance', fr: 'Gouvernance Algorithmique', hr: 'Algoritamsko Upravljanje', bs: 'Algoritamsko Upravljanje' },
  feat_2_desc: { en: 'Researching autonomous legal systems and self-executing constitutional frameworks.', fr: 'Recherche sur les systèmes juridiques autonomes et les cadres constitutionnels auto-exécutants.', hr: 'Istraživanje autonomnih pravnih sustava i samoprovodećih ustavnih okvira.', bs: 'Istraživanje autonomnih pravnih sistema i samoprovodećih ustavnih okvira.' },
  feat_3_title: { en: 'Global Compliance Data', fr: 'Données de Conformité Mondiale', hr: 'Globalni Podaci o Usklađenosti', bs: 'Globalni Podaci o Usklađenosti' },
  feat_3_desc: { en: 'Aggregating cross-border regulatory shifts into scannable, machine-readable datasets.', fr: 'Agrégation des changements réglementaires transfrontaliers en ensembles de données lisibles par machine.', hr: 'Objedinjavanje prekograničnih regulatornih promjena u strojno čitljive skupove podataka.', bs: 'Objedinjavanje prekograničnih regulatornih promjena u strojno čitljive skupove podataka.' },
  feat_4_title: { en: 'Ethical AI Interfacing', fr: 'Interfaçage IA Éthique', hr: 'Etičko Sučelje AI-a', bs: 'Etički Interfejs AI-a' },
  feat_4_desc: { en: 'Standardizing LLM integration within judicial workflows preserving human legal principles.', fr: 'Standardisation de l\'intégration des LLM dans les flux judiciaires préservant les principes humains.', hr: 'Standardizacija integracije LLM-a u pravne procese uz očuvanje ljudskih načela.', bs: 'Standardizacija integracije LLM-a u pravne procese uz očuvanje ljudskih načela.' },

  portal_badge: { en: 'Real-time Research Node', fr: 'Nœud de Recherche Temps Réel', hr: 'Čvor za Istraživanje u Stvarnom Vremenu', bs: 'Čvor za Istraživanje u Stvarnom Vremenu' },
  portal_title: { en: 'Legal Pulse', fr: 'Pouls Juridique', hr: 'Legal Pulse', bs: 'Legal Pulse' },
  portal_subtitle: { en: 'Analyzer', fr: 'Analyseur', hr: 'Analizator', bs: 'Analizator' },
  portal_desc: { en: 'Scan legal entities through our quantum-ready intelligence matrix.', fr: 'Scannez les entités juridiques via notre matrice d\'intelligence quantique.', hr: 'Skenirajte pravne subjekte putem naše kvantne obavještajne matrice.', bs: 'Skenirajte pravne subjekte putem naše kvantne obavještajne matrice.' },
  portal_input: { en: 'Enter legal protocol, jurisdiction, or entity name...', fr: 'Entrez le protocole, la juridiction ou le nom...', hr: 'Unesite pravni protokol, jurisdikciju ili naziv...', bs: 'Unesite pravni protokol, jurisdikciju ili naziv...' },
  portal_btn: { en: 'INITIATE SCAN', fr: 'LANCER SCAN', hr: 'POKRENI SKENIRANJE', bs: 'POKRENI SKENIRANJE' },
  portal_analyzing: { en: 'ANALYZING...', fr: 'ANALYSE...', hr: 'ANALIZIRANJE...', bs: 'ANALIZIRANJE...' },
  portal_processing: { en: 'Processing Quantum Strands...', fr: 'Traitement des brins quantiques...', hr: 'Obrada kvantnih niti...', bs: 'Obrada kvantnih niti...' },
  portal_ready: { en: 'Ready for input. Research Node #Q-42.', fr: 'Prêt pour la saisie. Nœud de recherche #Q-42.', hr: 'Spreman za unos. Istraživački čvor #Q-42.', bs: 'Spreman za unos. Istraživački čvor #Q-42.' },

  chat_placeholder: { en: 'Inquire with the Legal AI...', fr: 'Interroger l\'IA juridique...', hr: 'Postavite upit pravnoj AI...', bs: 'Postavite upit pravnoj AI...' },
  chat_loading: { en: 'Processing...', fr: 'Traitement...', hr: 'Obrađivanje...', bs: 'Obrađivanje...' },
  chat_welcome: { en: 'Q-Law Node active. How can I assist your legal engineering today?', fr: 'Nœud Q-Law actif. Comment puis-je vous aider aujourd\'hui?', hr: 'Q-Law čvor aktivan. Kako vam mogu pomoći s pravnim inženjeringom danas?', bs: 'Q-Law čvor aktivan. Kako vam mogu pomoći s pravnim inženjeringom danas?' },

  about_badge: { en: 'The Institution', fr: 'L\'Institution', hr: 'Institucija', bs: 'Institucija' },
  about_title_1: { en: 'Defining the', fr: 'Définir le', hr: 'Definiranje', bs: 'Definisanje' },
  about_title_gray: { en: 'Post-Classical', fr: 'Post-Classique', hr: 'Post-Klasične', bs: 'Post-Klasične' },
  about_title_2: { en: 'Legal Paradigm.', fr: 'Paradigme Juridique.', hr: 'Pravne Paradigme.', bs: 'Pravne Paradigme.' },
  about_p1: { 
    en: 'Founded in 2024, Q-Law Inc. (Q-Law.us) is a non-profit academic corporation focused on the formalization of legal protocols through computational proofs.',
    fr: 'Fondé en 2024, Q-Law Inc. (Q-Law.us) est une corporation académique à but non lucratif axée sur la formalisation des protocoles juridiques par des preuves informatiques.',
    hr: 'Osnovan 2024., Q-Law Inc. (Q-Law.us) je neprofitna akademska korporacija usmjerena na formalizaciju pravnih protokola putem računalnih dokaza.',
    bs: 'Osnovan 2024., Q-Law Inc. (Q-Law.us) je neprofitna akademska korporacija fokusirana na formalizaciju pravnih protokola putem računarskih dokaza.'
  },
  about_p2: {
    en: 'As legal systems evolve from text-based interpretation to algorithmic execution, our mission is to ensure that the digital foundations of justice remain transparent, verifiable, and equitable.',
    fr: 'Alors que les systèmes juridiques évoluent de l\'interprétation textuelle à l\'exécution algorithmique, notre mission est de garantir que les fondements numériques de la justice restent transparents.',
    hr: 'Kako se pravni sustavi razvijaju od tekstualnog tumačenja do algoritamskog izvršenja, naša je misija osigurati da digitalni temelji pravde ostanu transparentni, provjerljivi i pravedni.',
    bs: 'Kako se pravni sistemi razvijaju od tekstualnog tumačenja do algoritamskog izvršenja, naša misija je osigurati da digitalni temelji pravde ostanu transparentni, provjerljivi i pravedni.'
  },
  about_stat_fellows: { en: 'Research Fellows', fr: 'Chercheurs Associés', hr: 'Istraživači', bs: 'Istraživači' },
  about_stat_labs: { en: 'Global Labs', fr: 'Laboratoires Mondiaux', hr: 'Globalni Laboratoriji', bs: 'Globalni Laboratoriji' },
  about_stat_ethics: { en: 'Ethical Bounds', fr: 'Limites Éthiques', hr: 'Etičke Granice', bs: 'Etičke Granice' },
  about_lab_view: { en: 'Lab View: L-01', fr: 'Vue du Labo: L-01', hr: 'Pogled na Lab: L-01', bs: 'Pogled na Lab: L-01' },
  about_lab_name: { en: 'Geneva Quantum Node', fr: 'Nœud Quantique de Genève', hr: 'Ženevski Kvantni Čvor', bs: 'Ženevski Kvantni Čvor' },
  about_secure: { en: 'Quantum Secure', fr: 'Quantique Sécurisé', hr: 'Kvantno Sigurno', bs: 'Kvantno Sigurno' },

  footer_desc: { 
    en: 'Leading the global effort to standardize computational justice and quantum-ready legal structures.',
    fr: 'À la tête de l\'effort mondial pour normaliser la justice computationnelle et les structures juridiques prêtes pour le quantique.',
    hr: 'Predvodnik globalnih napora u standardizaciji računalne pravde i kvantno spremnih pravnih struktura.',
    bs: 'Predvodnik globalnih napora u standardizaciji računarske pravde i kvantno spremnih pravnih struktura.'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
