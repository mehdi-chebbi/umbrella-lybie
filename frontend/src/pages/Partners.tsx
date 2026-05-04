import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  DollarSign, Globe, Eye, Landmark, ArrowRight,
  Shield, Fish, TreePine, Waves, Leaf, MapPin, Cpu,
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

/* ─── Types ─── */
type Category = 'all' | 'principal' | 'national';

/* ─── Data ─── */
const categories: { key: Category; label: string }[] = [
  { key: 'all', label: 'Tous' },
  { key: 'principal', label: 'Principaux' },
  { key: 'national', label: 'Nationaux' },
];

const mainPartners = [
  {
    icon: DollarSign,
    name: 'FEM',
    fullName: "Fonds pour l'Environnement Mondial",
    role: 'Financement',
    description:
      "Le FEM est le mécanisme financier de la Convention. Il finance les projets de lutte contre la dégradation des terres dans les pays en développement.",
    category: 'principal' as Category,
  },
  {
    icon: Globe,
    name: 'PNUE',
    fullName: "Programme des Nations Unies pour l'Environnement",
    role: 'Mise en œuvre',
    description:
      "Le PNUE est l'agence d'exécution du projet, responsable de la coordination globale et du rapportage auprès des instances internationales.",
    category: 'principal' as Category,
  },
  {
    icon: Eye,
    name: 'OSS',
    fullName: 'Observatoire du Sahara et du Sahel',
    role: 'Appui technique',
    description:
      "L'OSS assure l'appui technique du projet, apportant son expertise régionale en matière de suivi de la désertification.",
    category: 'principal' as Category,
  },
  {
    icon: Landmark,
    name: 'Min. Environnement',
    fullName: "Ministère de l'Environnement de Libye",
    role: 'Partenaire national',
    description:
      "Le Ministère est le point focal national du projet, assurant la coordination inter-institutionnelle.",
    category: 'principal' as Category,
  },
];

const nationalInstitutions = [
  {
    icon: Shield,
    name: 'MEECC',
    fullName: "Ministère de l'Environnement",
    description: 'Coordination nationale des politiques environnementales et du changement climatique.',
    category: 'national' as Category,
  },
  {
    icon: Fish,
    name: 'GCA',
    fullName: 'General Authority for Environment',
    description: "Autorité nationale chargée de la protection et de la gestion de l'environnement.",
    category: 'national' as Category,
  },
  {
    icon: TreePine,
    name: 'LNWRA',
    fullName: 'Libyan National Water Resource Authority',
    description: "Gestion et surveillance des ressources en eau à l'échelle nationale.",
    category: 'national' as Category,
  },
  {
    icon: Waves,
    name: 'MCST',
    fullName: 'Ministry of Science and Technology',
    description: 'Coordination de la recherche scientifique et du transfert technologique.',
    category: 'national' as Category,
  },
  {
    icon: Leaf,
    name: 'UNDP Libye',
    fullName: 'Programme des Nations Unies pour le Développement',
    description: 'Appui au développement durable et renforcement des capacités institutionnelles.',
    category: 'national' as Category,
  },
  {
    icon: MapPin,
    name: 'NMC',
    fullName: 'National Meteorological Center',
    description: 'Collecte et analyse des données climatiques pour le suivi environnemental.',
    category: 'national' as Category,
  },
];

/* Partnership tiers */
const partnershipTiers = [
  {
    level: 'International',
    items: ['FEM — Financement', 'PNUE — Exécution', 'CNULCD — Cadre'],
    color: 'sand',
  },
  {
    level: 'Régional',
    items: ['OSS — Appui technique', 'Partage de données', 'Formation régionale'],
    color: 'earth',
  },
  {
    level: 'National',
    items: ["Ministère de l'Environnement", 'Institutions de recherche', 'ONG locales'],
    color: 'steel',
  },
];

/* ─── Page ─── */
export default function Partners() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const showMain = activeCategory === 'all' || activeCategory === 'principal';
  const showNational = activeCategory === 'all' || activeCategory === 'national';

  return (
    <div className="bg-canvas text-ink font-sans antialiased">
      <Navbar />

      {/* ═══════ HERO — Dark Split ═══════ */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-ink">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-[50%] h-full bg-gradient-to-r from-sand/[0.05] to-transparent" />
          <div className="absolute bottom-0 right-0 w-[40%] h-[50%] bg-gradient-to-tl from-earth/[0.04] to-transparent" />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-end">
            <div>
              <Reveal>
                <p className="section-eyebrow" style={{ color: '#C2956A' }}>
                  Partenaires
                </p>
              </Reveal>

              <Reveal delay="reveal-d1">
                <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white mb-8">
                  Une collaboration{' '}
                  <span className="font-serif font-normal italic text-sand">internationale</span>
                </h1>
              </Reveal>

              <Reveal delay="reveal-d2">
                <p className="text-white/50 text-base md:text-lg leading-[1.8] max-w-[48ch]">
                  Le programme UMBRELLA réunit des institutions internationales et des organisations nationales pour protéger la biodiversité et lutter contre la dégradation des terres en Libye.
                </p>
              </Reveal>
            </div>

            {/* Partnership tier rings */}
            <Reveal delay="reveal-d3">
              <div className="flex flex-col gap-4">
                {partnershipTiers.map((tier, i) => (
                  <div
                    key={tier.level}
                    className="flex items-center gap-4 p-4 border border-white/[0.06] rounded-xl bg-white/[0.02] group hover:border-sand/20 transition-all duration-400"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      tier.color === 'sand' ? 'bg-sand/20' : tier.color === 'earth' ? 'bg-earth/20' : 'bg-white/10'
                    }`}>
                      <div className={`w-3 h-3 rounded-full ${
                        tier.color === 'sand' ? 'bg-sand' : tier.color === 'earth' ? 'bg-earth' : 'bg-white/40'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.15em] text-white/50 mb-1">
                        Niveau {tier.level}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-0.5">
                        {tier.items.map((item) => (
                          <span key={item} className="text-sm text-white/30">{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ FILTER BAR ═══════ */}
      <section className="sticky top-16 z-40 bg-canvas/90 backdrop-blur-xl border-b border-wheat/50">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="flex items-center justify-between py-5">
            <div className="flex items-center gap-3">
              <Cpu size={14} className="text-sand" strokeWidth={1.5} />
              <p className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-steel">
                Les Acteurs du Projet
              </p>
            </div>
            <div className="flex gap-1">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.1em] rounded-lg transition-all duration-300 ${
                    activeCategory === cat.key
                      ? 'bg-ink text-white'
                      : 'text-steel hover:text-ink hover:bg-surface'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ MAIN PARTNERS — Asymmetric Layout ═══════ */}
      {showMain && (
        <section className="py-20 md:py-28">
          <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
            {activeCategory === 'all' && (
              <Reveal className="mb-14">
                <p className="section-eyebrow">Partenaires Principaux</p>
                <p className="text-steel max-w-[48ch] leading-[1.7] mt-2">
                  Les institutions internationales et nationales qui financent, pilotent et appuient le programme.
                </p>
              </Reveal>
            )}

            {/* First partner wide, rest in 3-col grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Featured partner */}
              <Reveal>
                <div className="group p-8 md:p-10 bg-surface border border-wheat/50 rounded-2xl transition-all duration-500 hover:border-sand-light hover:shadow-[0_24px_48px_-12px_rgba(28,25,23,0.06)] h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-16 h-16 rounded-xl bg-sand-glow border border-sand-light flex items-center justify-center group-hover:bg-sand/15 group-hover:border-sand transition-all duration-500">
                      <DollarSign size={28} className="text-sand" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.15em] text-sand bg-sand-glow px-3 py-1.5 rounded-full">
                      {mainPartners[0].role}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-2 group-hover:text-sand transition-colors">
                    {mainPartners[0].name}
                  </h3>
                  <p className="font-mono text-[0.6875rem] text-steel/70 mb-4">{mainPartners[0].fullName}</p>
                  <p className="text-steel leading-[1.8]">{mainPartners[0].description}</p>
                </div>
              </Reveal>

              {/* Second partner */}
              <Reveal delay="reveal-d1">
                <div className="group p-8 md:p-10 bg-surface border border-wheat/50 rounded-2xl transition-all duration-500 hover:border-sand-light hover:shadow-[0_24px_48px_-12px_rgba(28,25,23,0.06)] h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-16 h-16 rounded-xl bg-earth/10 border border-earth/20 flex items-center justify-center group-hover:bg-earth/15 group-hover:border-earth/30 transition-all duration-500">
                      <Globe size={28} className="text-earth" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.15em] text-earth bg-earth/10 px-3 py-1.5 rounded-full">
                      {mainPartners[1].role}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-2 group-hover:text-earth transition-colors">
                    {mainPartners[1].name}
                  </h3>
                  <p className="font-mono text-[0.6875rem] text-steel/70 mb-4">{mainPartners[1].fullName}</p>
                  <p className="text-steel leading-[1.8]">{mainPartners[1].description}</p>
                </div>
              </Reveal>
            </div>

            {/* Remaining partners in smaller cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {mainPartners.slice(2).map((partner, i) => {
                const Icon = partner.icon;
                return (
                  <Reveal key={partner.name} delay={`reveal-d${i + 2}`}>
                    <div className="group p-8 bg-surface border border-wheat/50 rounded-2xl transition-all duration-500 hover:border-sand-light hover:shadow-[0_24px_48px_-12px_rgba(28,25,23,0.06)]">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-sand-glow border border-sand-light flex items-center justify-center group-hover:bg-sand/15 group-hover:border-sand transition-all duration-500">
                          <Icon size={22} className="text-sand" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-[-0.02em] group-hover:text-sand transition-colors">
                            {partner.name}
                          </h3>
                          <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-steel/60">{partner.role}</p>
                        </div>
                      </div>
                      <p className="font-mono text-[0.6875rem] text-steel/60 mb-3">{partner.fullName}</p>
                      <p className="text-steel text-sm leading-[1.7]">{partner.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══════ NATIONAL INSTITUTIONS — List Layout ═══════ */}
      {showNational && (
        <section className="py-20 md:py-28 bg-ink text-white relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-radial from-earth/[0.06] to-transparent pointer-events-none" />

          <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
            {activeCategory === 'all' && (
              <Reveal className="mb-14">
                <p className="section-eyebrow">Institutions Nationales</p>
                <p className="text-white/40 max-w-[48ch] leading-[1.7] mt-2">
                  Les organisations libyennes qui mettent en œuvre le programme sur le terrain.
                </p>
              </Reveal>
            )}

            <div className="flex flex-col">
              {nationalInstitutions.map((inst, i) => {
                const Icon = inst.icon;
                return (
                  <Reveal key={inst.name} delay={`reveal-d${Math.min(i + 1, 7)}`}>
                    <div className={`group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-6 ${
                      i < nationalInstitutions.length - 1 ? 'border-b border-white/[0.06]' : ''
                    } transition-all duration-300 hover:pl-4`}>
                      {/* Icon + name */}
                      <div className="flex items-center gap-4 md:w-64 flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:bg-sand/10 group-hover:border-sand/20 transition-all duration-400">
                          <Icon size={18} className="text-white/40 group-hover:text-sand transition-colors" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold tracking-[-0.01em] group-hover:text-sand transition-colors">
                            {inst.name}
                          </h3>
                          <p className="font-mono text-[0.5625rem] text-white/30">{inst.fullName}</p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-white/40 text-sm leading-[1.6] flex-1">{inst.description}</p>

                      {/* Arrow */}
                      <ArrowRight size={16} className="text-white/10 group-hover:text-sand group-hover:translate-x-1 transition-all duration-300 hidden md:block flex-shrink-0" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══════ PARTNERSHIP MODEL — Concentric Diagram ═══════ */}
      {activeCategory === 'all' && (
        <section className="py-24 md:py-32 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-radial from-sand-glow to-transparent pointer-events-none" />

          <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
            <div className="text-center mb-16">
              <Reveal>
                <p className="section-eyebrow justify-center">Modèle de Partenariat</p>
              </Reveal>
              <Reveal delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1]">
                  De la coordination{' '}
                  <span className="font-serif font-normal italic">internationale</span> à l&apos;action locale
                </h2>
              </Reveal>
            </div>

            <Reveal delay="reveal-d2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {partnershipTiers.map((tier, i) => (
                  <div
                    key={tier.level}
                    className={`group relative p-8 rounded-2xl border transition-all duration-500 ${
                      i === 0
                        ? 'bg-sand-glow border-sand-light hover:border-sand'
                        : i === 1
                          ? 'bg-earth/5 border-earth/20 hover:border-earth/40'
                          : 'bg-surface border-wheat/50 hover:border-steel/30'
                    }`}
                  >
                    {/* Tier indicator */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`w-3 h-3 rounded-full ${
                        tier.color === 'sand' ? 'bg-sand' : tier.color === 'earth' ? 'bg-earth' : 'bg-steel'
                      }`} />
                      <span className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.15em] text-steel">
                        Niveau {tier.level}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] mb-6 group-hover:text-sand transition-colors">
                      {tier.level === 'International' ? 'Coordination globale' : tier.level === 'Régional' ? 'Appui technique' : 'Mise en œuvre terrain'}
                    </h3>

                    <ul className="space-y-3">
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm text-steel">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            tier.color === 'sand' ? 'bg-sand' : tier.color === 'earth' ? 'bg-earth' : 'bg-steel/40'
                          }`} />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Connector line to next tier */}
                    {i < 2 && (
                      <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                        <ArrowRight size={12} className="text-sand/40" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ═══════ CTA ═══════ */}
      <section className="py-20 border-t border-wheat/50">
        <div className="max-w-[800px] mx-auto px-6 lg:px-14 text-center">
          <Reveal>
            <p className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-steel mb-4">
              Retour au programme
            </p>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] mb-6">
              Découvrez le programme <span className="font-serif font-normal italic text-sand">UMBRELLA</span>
            </h2>
            <Link
              to="/a-propos"
              className="group inline-flex items-center gap-3 bg-ink text-white px-8 py-4 rounded-xl font-display text-sm font-semibold transition-all duration-300 hover:shadow-[0_32px_64px_-16px_rgba(28,25,23,0.1)] active:scale-[0.97]"
            >
              À Propos du Projet
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
