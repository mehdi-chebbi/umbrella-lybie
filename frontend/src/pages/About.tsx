import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Eye, Shield, BookOpen, ArrowRight, TreePine, Waves, Fish,
  BarChart3, FlaskConical, Users, Globe2, Compass, MapPin, Leaf, Cpu,
} from 'lucide-react';

/* ─── Reveal wrapper ─── */
function Reveal({ children, delay = '', className = '' }: { children: React.ReactNode; delay?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(node); } },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''} ${delay} ${className}`}>
      {children}
    </div>
  );
}

/* ─── Data ─── */
const missionPillars = [
  {
    icon: Eye,
    title: 'Surveillance Environnementale',
    description: "Collecte et analyse continue des données environnementales à travers le pays. Des capteurs terrestres et marins permettent de suivre en temps réel l'état de nos écosystèmes — zones arides, littoral méditerranéen, oasis et régions sahariennes.",
    stat: '2 847',
    statLabel: 'capteurs actifs',
  },
  {
    icon: Shield,
    title: 'Conservation & Restauration',
    description: "Des programmes actifs de protection et de restauration des écosystèmes marins, côtiers et terrestres. Du suivi de la désertification à la préservation des nappes phréatiques, chaque action vise à préserver le patrimoine naturel de la Libye.",
    stat: '87+',
    statLabel: 'espèces suivies',
  },
  {
    icon: BookOpen,
    title: 'Éducation & Renforcement',
    description: "Formation des institutions libyennes et des communautés locales aux enjeux environnementaux. Transfert de compétences techniques pour que la Libye possède son propre système de surveillance à terme.",
    stat: '5',
    statLabel: 'écorégions couvertes',
  },
];

const keyFigures = [
  { value: '1 770', unit: 'km', label: 'Littoral méditerranéen', icon: Waves },
  { value: '90', unit: '%', label: 'Territoire aride', icon: Shield },
  { value: '87+', unit: '', label: 'Espèces menacées', icon: TreePine },
  { value: '5', unit: '', label: 'Écorégions surveillées', icon: Fish },
];

const approachSteps = [
  {
    num: '01',
    icon: Compass,
    title: 'Évaluation des Écosystèmes',
    desc: "Inventaires biologiques exhaustifs et cartographie des habitats naturels sur l'ensemble du territoire. Identification des zones vulnérables et des priorités de conservation.",
  },
  {
    num: '02',
    icon: FlaskConical,
    title: 'Collecte de Données',
    desc: "Acquisition systématique de données environnementales via des protocoles scientifiques rigoureux. Utilisation de technologies modernes : drones, capteurs IoT, satellites et analyses en laboratoire.",
  },
  {
    num: '03',
    icon: BarChart3,
    title: 'Analyse & Modélisation',
    desc: "Traitement statistique avancé et modélisation prédictive des tendances environnementales. Systèmes d'information géographique (SIG) pour la visualisation spatiale des données.",
  },
  {
    num: '04',
    icon: Users,
    title: 'Action Communautaire',
    desc: "Mise en œuvre de programmes de conservation avec les communautés locales. Formation des agriculteurs et des jeunes aux pratiques durables et respectueuses de l'environnement.",
  },
  {
    num: '05',
    icon: Globe2,
    title: 'Suivi & Partage',
    desc: "Monitoring à long terme des actions menées et adaptation continue des stratégies. Partage ouvert des données et des résultats avec les partenaires internationaux et la communauté scientifique.",
  },
];

const libyaContext = [
  {
    title: 'Biodiversité sous pression',
    text: "De la Méditerranée au Sahara, la Libye abrite des écosystèmes uniques — oasis millénaires, littoral méditerranéen, zones humides côtières. Chaque écorégion recèle des espèces endémiques qu'on ne trouve nulle part ailleurs.",
  },
  {
    title: 'Dégradation accélérée',
    text: "Le changement climatique, la surexploitation des nappes phréatiques, la désertification et l'urbanisation côtière exercent une pression grandissante sur ces écosystèmes fragiles. 90% du territoire est déjà classé aride ou semi-aride.",
  },
  {
    title: 'Engagement international',
    text: "En tant que signataire de la CDB, de la CNULCD et de la Convention sur le climat, la Libye s'est engagée à lutter contre la dégradation des terres et à préserver sa biodiversité. Le programme UMBRELLA est l'instrument de cet engagement.",
  },
];

const methodologyTools = [
  'Télédétection satellitaire',
  'SIG Open Source',
  'Capteurs IoT',
  'Drones',
  'ADN environnemental',
  'Capteurs IoT marins',
  'Rapportage CNULCD',
  'Indicateurs biodiversité',
];

/* ─── Page ─── */
export default function About() {
  return (
    <div className="bg-canvas text-ink font-sans antialiased">
      <Navbar />

      {/* ═══════ HERO — Asymmetric Offset ═══════ */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-ink">
        {/* Background atmosphere */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-sand/[0.06] to-transparent" />
          <div className="absolute bottom-0 left-0 w-[40%] h-[60%] bg-gradient-to-tr from-earth/[0.05] to-transparent" />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-end">
            <div>
              <Reveal>
                <p className="section-eyebrow" style={{ color: '#C2956A' }}>
                  À Propos du Programme
                </p>
              </Reveal>

              <Reveal delay="reveal-d1">
                <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white mb-8">
                  Un programme pour la{' '}
                  <span className="font-serif font-normal italic text-sand">Libye</span>
                </h1>
              </Reveal>

              <Reveal delay="reveal-d2">
                <p className="text-white/50 text-base md:text-lg leading-[1.8] max-w-[48ch]">
                  UMBRELLA Libye est un programme financé par le Fonds pour l&apos;Environnement Mondial
                  (FEM) et mis en œuvre par le Programme des Nations Unies pour l&apos;Environnement
                  (PNUE), dédié à la surveillance et à la protection des écosystèmes uniques de la Libye.
                </p>
              </Reveal>
            </div>

            {/* Key figures stacked */}
            <div className="grid grid-cols-2 gap-4">
              {keyFigures.map((fig, i) => {
                const Icon = fig.icon;
                return (
                  <Reveal key={fig.label} delay={`reveal-d${i + 2}`}>
                    <div className="p-5 border border-white/[0.06] rounded-xl bg-white/[0.02] group hover:border-sand/30 hover:bg-sand/[0.04] transition-all duration-500">
                      <Icon size={16} className="text-white/20 mb-3 group-hover:text-sand transition-colors" strokeWidth={1.5} />
                      <p className="font-mono text-2xl md:text-3xl font-medium text-white tracking-[-0.03em]">
                        {fig.value}<span className="text-sand text-[0.5em] ml-0.5">{fig.unit}</span>
                      </p>
                      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-white/30 mt-1">{fig.label}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ CONTEXT — Stacked Offset Cards ═══════ */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute bottom-0 right-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-sand-glow to-transparent pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="lg:grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24">
            {/* Left: sticky header */}
            <div className="lg:sticky lg:top-32 lg:self-start mb-12 lg:mb-0">
              <Reveal>
                <p className="section-eyebrow">Le Contexte</p>
              </Reveal>
              <Reveal delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] mb-4">
                  Un pays <span className="font-serif font-normal italic">unique</span> sous pression
                </h2>
              </Reveal>
              <Reveal delay="reveal-d2">
                <p className="text-steel leading-[1.7] max-w-[36ch]">
                  De la Méditerranée aux portes du Sahara, la Libye fait face à des défis environnementaux sans précédent.
                </p>
              </Reveal>

              {/* Map SVG */}
              <Reveal delay="reveal-d3">
                <div className="mt-8 relative">
                  <div className="aspect-[4/5] rounded-2xl bg-ink overflow-hidden relative">
                    <div className="absolute inset-0 opacity-[0.06]">
                      <svg viewBox="0 0 200 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                        <ellipse cx="100" cy="130" rx="70" ry="110" fill="none" stroke="white" strokeWidth="0.5"/>
                        <circle cx="80" cy="100" r="3" fill="#C2956A" opacity="0.6"/>
                        <circle cx="120" cy="80" r="3" fill="#C2956A" opacity="0.6"/>
                        <circle cx="90" cy="160" r="3" fill="#2D6A4F" opacity="0.6"/>
                        <circle cx="110" cy="200" r="3" fill="#2D6A4F" opacity="0.6"/>
                        <circle cx="100" cy="140" r="3" fill="#C2956A" opacity="0.6"/>
                      </svg>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-white/30">Libye — Zones de surveillance</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: context cards */}
            <div className="flex flex-col gap-6">
              {libyaContext.map((item, i) => (
                <Reveal key={item.title} delay={`reveal-d${i + 1}`}>
                  <div className="group p-8 md:p-10 bg-surface border border-wheat/50 rounded-2xl transition-all duration-500 hover:border-sand-light hover:shadow-[0_24px_48px_-12px_rgba(28,25,23,0.06)]">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-sand mt-1">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-xl md:text-2xl font-bold tracking-[-0.02em] group-hover:text-sand transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-steel leading-[1.8] pl-12">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ MISSION — Horizontal Scrollable Cards ═══════ */}
      <section className="py-24 md:py-32 bg-ink text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-radial from-earth/[0.06] to-transparent pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <Reveal>
                <p className="section-eyebrow">Notre Mission</p>
              </Reveal>
              <Reveal delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1]">
                  Trois piliers pour <br />
                  <span className="font-serif font-normal italic">un objectif commun</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay="reveal-d2">
              <p className="text-white/40 max-w-[36ch] leading-[1.7] text-sm">
                Chaque pilier renforce les autres — de la collecte de données à l&apos;action terrain, en passant par le renforcement des capacités locales.
              </p>
            </Reveal>
          </div>

          {/* Asymmetric cards: first wide, two stacked */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
            {/* Wide first card */}
            <Reveal>
              <div className="group p-8 md:p-10 bg-white/[0.03] border border-white/[0.06] rounded-2xl transition-all duration-500 hover:border-sand/30 hover:bg-sand/[0.04] h-full">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-xl bg-sand/[0.08] border border-sand/20 flex items-center justify-center group-hover:bg-sand/15 group-hover:border-sand/30 transition-all duration-500">
                    <Eye size={26} className="text-sand" strokeWidth={1.5} />
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-3xl md:text-4xl font-medium text-white tracking-[-0.03em]">{missionPillars[0].stat}</p>
                    <p className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-white/30">{missionPillars[0].statLabel}</p>
                  </div>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold tracking-[-0.02em] text-white mb-4 group-hover:text-sand transition-colors">
                  {missionPillars[0].title}
                </h3>
                <p className="text-white/50 leading-[1.8]">{missionPillars[0].description}</p>
              </div>
            </Reveal>

            {/* Two stacked cards */}
            <div className="flex flex-col gap-6">
              {missionPillars.slice(1).map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={`reveal-d${i + 1}`}>
                    <div className="group p-8 bg-white/[0.03] border border-white/[0.06] rounded-2xl transition-all duration-500 hover:border-sand/30 hover:bg-sand/[0.04]">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-sand/[0.08] border border-sand/20 flex items-center justify-center group-hover:bg-sand/15 group-hover:border-sand/30 transition-all duration-500">
                          <Icon size={22} className="text-sand" strokeWidth={1.5} />
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-2xl font-medium text-white tracking-[-0.03em]">{pillar.stat}</p>
                          <p className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-white/30">{pillar.statLabel}</p>
                        </div>
                      </div>
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-white mb-3 group-hover:text-sand transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-white/50 leading-[1.7] text-sm">{pillar.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ APPROACH — Horizontal Process Flow ═══════ */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="lg:grid lg:grid-cols-2 gap-16 lg:gap-24 mb-16">
            <div>
              <Reveal>
                <p className="section-eyebrow">Notre Approche</p>
              </Reveal>
              <Reveal delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] mb-4">
                  Méthodologie{' '}
                  <span className="font-serif font-normal italic">scientifique</span> et participative
                </h2>
              </Reveal>
            </div>
            <Reveal delay="reveal-d2">
              <div className="flex items-end h-full">
                <p className="text-steel leading-[1.8] max-w-[44ch]">
                  Notre approche repose sur des protocoles scientifiques rigoureux combinés à la participation active des communautés locales. Chaque étape garantit la fiabilité des données et l&apos;impact des actions de conservation.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Process Steps — horizontal on desktop, vertical on mobile */}
          <div className="relative">
            {/* Horizontal connector line (desktop) */}
            <div className="hidden lg:block absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-sand-light via-sand-light to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
              {approachSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.num} delay={`reveal-d${Math.min(i + 1, 7)}`}>
                    <div className="group relative">
                      {/* Step number circle */}
                      <div className="w-16 h-16 rounded-full bg-surface border-2 border-sand-light flex items-center justify-center relative z-10 mb-6 transition-all duration-500 group-hover:bg-sand group-hover:border-sand group-hover:scale-110">
                        <span className="font-mono text-sm font-semibold text-sand group-hover:text-white transition-colors">{step.num}</span>
                      </div>

                      <div className="w-10 h-10 rounded-lg bg-sand-glow flex items-center justify-center mb-4 group-hover:bg-sand/[0.15] transition-all duration-300">
                        <Icon size={18} className="text-sand" strokeWidth={1.5} />
                      </div>

                      <h3 className="font-display text-base font-bold tracking-[-0.01em] mb-2 group-hover:text-sand transition-colors leading-[1.3]">
                        {step.title}
                      </h3>
                      <p className="text-steel text-sm leading-[1.7]">{step.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Tools */}
          <Reveal delay="reveal-d3">
            <div className="mt-16 pt-10 border-t border-wheat/50">
              <div className="flex items-center gap-3 mb-6">
                <Cpu size={16} className="text-sand" strokeWidth={1.5} />
                <p className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-steel">
                  Outils & Technologies
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {methodologyTools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 border border-wheat/50 rounded-lg font-mono text-[0.6875rem] text-steel transition-all duration-300 hover:border-sand hover:text-sand hover:bg-sand-glow cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ CTA — Cinematic Closer ═══════ */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-radial from-sand-glow to-transparent pointer-events-none" />

        <div className="relative max-w-[800px] mx-auto px-6 lg:px-14 text-center">
          <Reveal>
            <p className="section-eyebrow justify-center">Ensemble</p>
          </Reveal>
          <Reveal delay="reveal-d1">
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.035em] leading-[1.1] mb-6">
              Ensemble, protégeons{' '}
              <span className="font-serif font-normal italic">la Libye</span>
            </h2>
          </Reveal>
          <Reveal delay="reveal-d2">
            <p className="text-steel leading-[1.7] max-w-[40ch] mx-auto mb-10">
              Découvrez nos partenaires et les institutions qui rendent ce projet possible.
            </p>
          </Reveal>
          <Reveal delay="reveal-d3">
            <Link
              to="/partenaires"
              className="group inline-flex items-center gap-3 bg-ink text-white px-8 py-4 rounded-xl font-display text-sm font-semibold transition-all duration-300 hover:shadow-[0_32px_64px_-16px_rgba(28,25,23,0.1)] active:scale-[0.97]"
            >
              Découvrir les Partenaires
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
