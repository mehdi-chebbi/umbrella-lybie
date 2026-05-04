import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ArrowRight,
  ArrowDown,
  Mail,
  MapPin,
  Clock,
  Eye,
  FlaskConical,
  Users,
  Globe,
  Send,
  ChevronDown,
} from 'lucide-react';

/* ─── Images ─── */
import heroImage from '@/assets/hero-desert.png';
import aboutImage from '@/assets/about-land.png';
import articleFezzan from '@/assets/article-fezzan.png';
import articleLittoral from '@/assets/article-littoral.png';
import articleEau from '@/assets/article-eau.png';
import projetPhare from '@/assets/projet-phare.png';

/* ─── Stats ─── */
const stats = [
  { value: '1 770 km', label: 'Littoral méditerranéen', live: true },
  { value: '90 %', label: 'Territoire aride', live: false },
  { value: '87+', label: 'Espèces menacées', live: true },
  { value: '5', label: 'Écorégions surveillées', live: false },
  { value: '2 847', label: 'Capteurs actifs', live: true },
  { value: '12 min', label: 'Intervalle rafraîchissement', live: false },
  { value: '99.87%', label: 'Uptime (30j)', live: true },
  { value: '1.76M km²', label: 'Zone couverte', live: false },
];

/* ─── Stories ─── */
const stories = [
  {
    image: articleFezzan,
    category: 'Désertification',
    date: '15 Mars 2025',
    title: 'Avancée de la désertification dans le Fezzan : les données satellites révèlent une accélération',
    description:
      "L'analyse des images satellite sur les 12 derniers mois montre une progression de 8% de la surface dégradée dans le bassin du Fezzan, principalement autour des zones de pâturage traditionnelles.",
  },
  {
    image: articleLittoral,
    category: 'Cartographie',
    date: '28 Février 2025',
    title: 'Cartographie côtière : nouveau modèle prédictif déployé',
    description:
      "Le nouveau modèle intègre les données marines IoT et l'imagerie satellite pour prédire les zones d'érosion côtière.",
  },
  {
    image: articleEau,
    category: 'Ressources en eau',
    date: '10 Février 2025',
    title: "Ressources en eau : les nappes phréatiques sous surveillance renforcée",
    description:
      'Déploiement de 47 nouveaux capteurs souterrains pour monitorer la baisse des nappes dans les régions les plus touchées.',
  },
];

/* ─── Axes d'Action ─── */
const axesAction = [
  {
    icon: Eye,
    num: '01',
    label: 'Surveillance Environnementale',
    title: 'Collecte continue de données sur la dégradation des terres, la qualité de l\'eau et la biodiversité',
    description:
      "Réseau de capteurs IoT, imagerie satellite et surveillance drone — fusionnés en une surface de risque qui se met à jour toutes les 12 minutes sur toutes les zones surveillées.",
    tags: ['Télédétection', 'Capteurs IoT', 'Drones', 'ADN environnemental'],
  },
  {
    icon: FlaskConical,
    num: '02',
    label: 'Recherche et Analyse',
    title: 'Télédétection, SIG et modélisation prédictive au service des décisions politiques',
    description:
      "Modèles statistiques entraînés sur 12 ans de données régionales. Seules les déviations significatives atteignent votre tableau de bord — avec le contexte pour comprendre pourquoi.",
    tags: ['SIG Open Source', 'Modélisation', 'Analyse prédictive'],
  },
  {
    icon: Users,
    num: '03',
    label: 'Formation et Renforcement des Capacités',
    title: "Renforcer les institutions libyennes et les communautés locales pour une autonomie durable",
    description:
      "Programmes de formation certifiants, transfert de compétences techniques et accompagnement institutionnel — pour que la Libye possède son propre système de surveillance à terme.",
    tags: ['Capacités locales', 'Transfert technologique', 'Formation certifiante'],
  },
  {
    icon: Globe,
    num: '04',
    label: 'Partenariats et Coordination',
    title: "Coordonner les acteurs nationaux, régionaux et internationaux pour un impact maximal",
    description:
      "Alignement avec les conventions CNULCD, CDB et ODD 15. Synergie entre gouvernement libyen, PNUD, FEM, OSS et l'ensemble des partenaires techniques du programme.",
    tags: ['CNULCD', 'CDB', 'ODD 15', 'Coordination régionale'],
  },
];

/* ─── Projet Phare Metadata ─── */
const phareMetadata = [
  { label: 'Fezzan', value: 'Sud-Ouest' },
  { label: 'Superficie', value: '~15 km²' },
  { label: 'Nappe', value: '-2.4m/an' },
  { label: 'Depuis', value: '2022' },
  { label: 'Statut', value: 'UNESCO' },
];

/* ─── Terminal Lines ─── */
const terminalLines = [
  { prompt: '>', key: 'zone', val: 'fezzan_bassin' },
  { prompt: '>', key: 'indice_humidité', val: '47.2mm ▼ -12%', warn: true },
  { prompt: '>', key: 'dégradation_sol', val: 'accéléré', warn: true },
  { prompt: '>', key: 'biodiversité_alerte', val: '3 espèces en déclin' },
  { prompt: '>', key: 'nappe_phréatique', val: '-2.4m / an', warn: true },
];

/* ─── Challenge Facts ─── */
const challengeFacts = [
  { num: '1 770', text: 'km de côte méditerranéenne sous pression côtière et urbanisation' },
  { num: '87+', text: 'espèces menacées nécessitant un suivi continu et coordonné' },
  { num: '5', text: 'écorégions distinctes du littoral au Sahara, chacune unique' },
  { num: '2.4m', text: 'baisse annuelle de la nappe phréatique à Ghadames' },
];

/* ─── Scroll Reveal Hook ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

/* ─── Reveal Wrapper ─── */
function RevealBlock({ children, delay = '' }: { children: React.ReactNode; delay?: string }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''} ${delay}`}>
      {children}
    </div>
  );
}

/* ─── Page Component ─── */
export default function Home() {
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Merci ! Votre demande a été envoyée avec succès.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="bg-canvas text-ink font-sans antialiased">
      {/* Toast */}
      <div className={`toast ${toastVisible ? 'show' : ''}`}>{toastMessage}</div>

      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Désert libyen"
            className="w-full h-full object-cover opacity-40 animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
        </div>

        {/* Animated dune gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 left-[-10%] w-[120%] h-[45%] rounded-[50%_50%_0_0] bg-gradient-to-b from-sand/[0.06] to-sand/[0.12] animate-dune-1" />
          <div className="absolute bottom-0 left-[-10%] w-[120%] h-[35%] rounded-[50%_50%_0_0] bg-gradient-to-b from-sand/[0.08] to-sand/[0.18] animate-dune-2" />
          <div className="absolute bottom-0 left-[-10%] w-[120%] h-[22%] rounded-[50%_50%_0_0] bg-gradient-to-b from-sand/[0.10] to-sand/[0.25] animate-dune-3" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-[2px] h-[2px] bg-sand rounded-full opacity-0 animate-particle"
              style={{
                left: `${10 + (i * 7.5) % 85}%`,
                top: `${10 + (i * 13) % 80}%`,
                animationDelay: `${(i * 0.8) % 5}s`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 pb-24 md:pb-32 lg:px-14">
          <div className="animate-fade-up" style={{ opacity: 0, animationDelay: '0.3s' }}>
            <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.25em] text-sand mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-sand inline-block" />
              Programme FEM / PNUD — Libye
            </p>
          </div>

          <h1
            className="font-display text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.92] tracking-[-0.05em] text-white mb-8 animate-fade-up"
            style={{ opacity: 0, animationDelay: '0.5s' }}
          >
            Pré<span className="font-serif font-normal italic tracking-[-0.02em]">server</span>
            <br />
            les <span className="text-stroke" style={{ WebkitTextStroke: '1.5px white', color: 'transparent' }}>terres</span>
            <br />
            de <span className="text-sand">Libye</span>
          </h1>

          <div
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 animate-fade-up"
            style={{ opacity: 0, animationDelay: '0.7s' }}
          >
            <p className="text-steel text-base md:text-[1.0625rem] leading-[1.75] max-w-[42ch]">
              De la Méditerranée aux portes du Sahara, UMBRELLA combine télédétection, capteurs IoT et savoir local pour transformer la surveillance environnementale en action concrète.
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={() => scrollTo('#axes')}
                className="inline-flex items-center gap-3 bg-white text-ink px-6 py-3.5 rounded-lg font-display text-sm font-semibold transition-transform duration-300 hover:-translate-y-px active:scale-[0.97]"
              >
                <span>Explorer le programme</span>
                <ArrowRight size={14} />
              </button>
              <button
                onClick={() => scrollTo('#challenge')}
                className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3.5 rounded-lg font-display text-sm font-medium transition-colors duration-300 hover:border-sand hover:text-sand active:scale-[0.97]"
              >
                Notre approche
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-sand animate-scroll-pulse" />
        </div>
      </section>

      {/* ═══════ DATA TICKER ═══════ */}
      <section className="py-8 border-t border-b border-wheat/50 bg-surface overflow-hidden">
        <div className="overflow-hidden">
          <div className="flex gap-12 w-max animate-ticker">
            {[...stats, ...stats].map((stat, i) => (
              <div key={i} className="flex items-center gap-3 whitespace-nowrap">
                <div className={`w-[5px] h-[5px] rounded-full flex-shrink-0 ${stat.live ? 'bg-earth' : 'bg-sand'}`} />
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-muted">{stat.label}</span>
                <span className="font-mono text-[0.8125rem] font-medium text-ink tracking-[-0.02em]">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CHALLENGE — Split Dark/Light ═══════ */}
      <section id="challenge" className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          {/* Dark side */}
          <div className="bg-ink text-white p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute -top-1/2 -right-[30%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

            <RevealBlock>
              <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-6">
                Dégradation des terres — Afrique du Nord
              </p>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <p className="font-mono text-[clamp(5rem,12vw,10rem)] font-medium tracking-[-0.06em] leading-[0.85] text-white mb-8">
                90<span className="text-[0.4em] text-sand align-super ml-[-0.1em]">%</span>
              </p>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-white/50 max-w-[32ch] leading-[1.7]">
                De la superficie de la Libye est classée comme zone aride ou semi-aride, rendant la dégradation des terres existentielle pour les communautés et la biodiversité.
              </p>
            </RevealBlock>

            {/* Terminal */}
            <RevealBlock delay="reveal-d3">
              <div className="mt-10 bg-white/[0.04] border border-white/[0.06] rounded-xl overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06]">
                  <div className="w-[7px] h-[7px] rounded-full bg-white/10" />
                  <div className="w-[7px] h-[7px] rounded-full bg-white/10" />
                  <div className="w-[7px] h-[7px] rounded-full bg-sand animate-live-blink" />
                  <span className="font-mono text-[0.5625rem] uppercase tracking-[0.15em] text-white/30 ml-2">
                    umbrella-monitor — feed live
                  </span>
                </div>
                <div className="p-5 font-mono text-[0.6875rem] leading-[2] text-white/40">
                  {terminalLines.map((line, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="text-sand">{line.prompt}</span>
                      <span className="text-white/60">{line.key}</span>
                      <span className={line.warn ? 'text-[#E8A838]' : 'text-white/35'}>{line.val}</span>
                    </div>
                  ))}
                  <div className="flex gap-3">
                    <span className="text-sand">&gt;</span>
                    <span className="inline-block w-[6px] h-[12px] bg-sand animate-cursor-blink align-middle ml-0.5" />
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Light side */}
          <div className="bg-canvas p-10 md:p-12 lg:p-16 flex flex-col justify-center">
            <RevealBlock>
              <p className="section-eyebrow">Le contexte</p>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] mb-6">
                La Libye fait face à une <span className="font-serif font-normal italic">urgence</span> silencieuse
              </h2>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-steel max-w-[44ch] leading-[1.75] mb-8">
                La désertification avance, les nappes phréatiques s'épuisent, et la biodiversité s'effondre. Le programme UMBRELLA Libye, financé par le FEM et mis en œuvre par le PNUD, déploie une infrastructure de surveillance sans précédent pour le pays.
              </p>
            </RevealBlock>

            <div className="flex flex-col gap-3">
              {challengeFacts.map((fact, i) => (
                <RevealBlock key={i} delay={`reveal-d${i + 3}`}>
                  <div className="flex items-center gap-4 p-4 bg-surface border border-wheat/50 rounded-lg transition-transform duration-300 hover:translate-x-1.5 hover:border-sand-light">
                    <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[4rem]">{fact.num}</span>
                    <span className="text-sm text-steel leading-[1.5]">{fact.text}</span>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section id="about" className="py-24 md:py-32 bg-ink text-white relative overflow-hidden">
        <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <RevealBlock>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={aboutImage}
                    alt="Terre craquelée — dégradation des sols en Libye"
                    className="w-full h-[500px] md:h-[650px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 border border-white/10 p-4 md:p-6 bg-ink rounded-xl">
                  <p className="font-mono text-3xl md:text-4xl font-medium tracking-[-0.03em]">2022</p>
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.15em] text-white/40 mt-1">
                    Lancement du Programme
                  </p>
                </div>
              </div>
            </RevealBlock>

            {/* Text */}
            <div>
              <RevealBlock>
                <p className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  À Propos
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] mb-8">
                  Le Programme
                  <br />
                  <span className="font-serif font-normal italic">en Libye</span>
                </h2>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <div className="space-y-5 text-sm leading-[1.75] text-white/60">
                  <p>
                    UMBRELLA Libye est un programme financé par le Fonds pour l&apos;Environnement Mondial
                    (FEM) et mis en œuvre par le Programme des Nations Unies pour l&apos;Environnement
                    (PNUE), en partenariat avec le gouvernement libyen.
                  </p>
                  <p>
                    Du littoral méditerranéen aux confins du Sahara, le programme combine télédétection
                    satellitaire, capteurs IoT et participation communautaire pour fournir des données
                    environnementales fiables et exploitables.
                  </p>
                  <p>
                    Sa mission : surveiller la dégradation des terres et protéger la biodiversité dans
                    l&apos;un des pays les plus arides d&apos;Afrique du Nord.
                  </p>
                </div>
              </RevealBlock>

              {/* Technologies */}
              <RevealBlock delay="reveal-d3">
                <div className="mt-10 pt-8 border-t border-white/10">
                  <p className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-white/30 mb-4">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Télédétection', 'SIG Open Source', 'Capteurs IoT', 'Drones', 'ADN environnemental'].map(
                      (tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1.5 border border-white/10 rounded-md font-mono text-[0.6875rem] text-white/50 transition-colors duration-300 hover:border-sand hover:text-sand"
                        >
                          {tool}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </RevealBlock>

              {/* Engagements */}
              <RevealBlock delay="reveal-d4">
                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-white/30 mb-4">
                    Engagements
                  </p>
                  <div className="space-y-3">
                    {[
                      { name: 'Convention sur la Lutte contre la Désertification (CNULCD)', year: 'Cadre' },
                      { name: 'Convention sur la Diversité Biologique (CDB)', year: 'Cadre' },
                      { name: 'Objectifs de Développement Durable (ODD 15)', year: 'Cible' },
                    ].map((item) => (
                      <div key={item.name} className="flex justify-between items-center">
                        <span className="text-sm text-white/60">{item.name}</span>
                        <span className="font-mono text-[0.6875rem] text-white/30">{item.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ AXES D'ACTION — Vertical Staggered ═══════ */}
      <section id="axes" className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-sand-glow to-transparent pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="mb-16">
            <RevealBlock>
              <p className="section-eyebrow">Axes d'intervention</p>
            </RevealBlock>
            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] mb-4">
                Quatre piliers pour <span className="font-serif font-normal italic">préserver</span> les terres
              </h2>
            </RevealBlock>
            <RevealBlock delay="reveal-d2">
              <p className="text-base text-steel max-w-[48ch] leading-[1.7]">
                Chaque axe est une couche de signal qui se renforce mutuellement — de la collecte brute à la décision éclairée.
              </p>
            </RevealBlock>
          </div>

          {/* Axes list with vertical connector */}
          <div className="relative">
            {/* Connector line */}
            <div className="absolute left-6 lg:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-sand-light to-transparent" />

            {axesAction.map((axis, i) => {
              const Icon = axis.icon;
              return (
                <RevealBlock key={axis.num} delay={`reveal-d${Math.min(i + 1, 7)}`}>
                  <div
                    className={`grid grid-cols-[56px_1fr] lg:grid-cols-[64px_1fr] gap-6 lg:gap-10 py-10 lg:py-14 border-b border-wheat/50 relative ${
                      i % 2 === 1 ? 'lg:pl-16' : ''
                    }`}
                  >
                    {/* Marker */}
                    <div className="flex justify-center lg:justify-start">
                      <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-surface border-2 border-sand-light flex items-center justify-center relative z-10 transition-all duration-400 hover:bg-sand hover:border-sand hover:scale-110 group">
                        <span className="font-mono text-sm lg:text-base font-semibold text-sand group-hover:text-white transition-colors">{axis.num}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="group">
                      <p className="font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-sand mb-3">
                        {axis.label}
                      </p>
                      <h3 className="font-display text-lg md:text-[1.75rem] font-bold tracking-[-0.02em] leading-[1.2] mb-3 transition-colors duration-300 group-hover:text-sand">
                        {axis.title}
                      </h3>
                      <p className="text-[0.9375rem] text-steel max-w-[50ch] leading-[1.7] mb-4">
                        {axis.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {axis.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.08em] px-3 py-1.5 rounded-full border border-wheat/50 text-steel transition-all duration-300 group-hover:border-sand-light group-hover:text-sand group-hover:bg-sand-glow"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ PROJET PHARE — Cinematic Spotlight ═══════ */}
      <section id="projet" className="py-24 md:py-32">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <RevealBlock>
            <p className="section-eyebrow">Projet phare</p>
          </RevealBlock>

          <RevealBlock delay="reveal-d1">
            <div className="relative rounded-3xl overflow-hidden min-h-[520px] flex items-end bg-gradient-to-br from-ink via-charcoal to-[#4A4039]">
              {/* Background effects */}
              <div className="absolute inset-0 opacity-[0.08]" style={{
                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(194,149,106,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(45,106,79,0.3) 0%, transparent 50%)',
              }} />
              <div className="absolute inset-0 opacity-[0.03] paper-texture" />

              {/* Topographic lines */}
              <div className="absolute inset-0 opacity-[0.06]">
                <svg viewBox="0 0 1200 520" className="w-full h-full" preserveAspectRatio="none">
                  <path d="M0 400 Q150 300 300 350 T600 280 T900 320 T1200 250" fill="none" stroke="white" strokeWidth="0.5"/>
                  <path d="M0 420 Q150 340 300 380 T600 310 T900 340 T1200 270" fill="none" stroke="white" strokeWidth="0.5"/>
                  <path d="M0 440 Q150 370 300 400 T600 340 T900 370 T1200 290" fill="none" stroke="white" strokeWidth="0.5"/>
                  <path d="M0 460 Q150 400 300 420 T600 370 T900 390 T1200 320" fill="none" stroke="white" strokeWidth="0.5"/>
                </svg>
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 md:p-12 lg:p-16 w-full">
                <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-end">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-sand bg-sand/[0.12] px-4 py-2 rounded-full mb-6">
                      <span className="w-[5px] h-[5px] rounded-full bg-sand" />
                      Projet phare — En cours
                    </div>
                    <h3 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-white tracking-[-0.03em] leading-[1.15] mb-4">
                      Oasis de <span className="font-serif font-normal italic">Ghadames</span>
                    </h3>
                    <p className="text-[0.9375rem] text-white/50 max-w-[42ch] leading-[1.7]">
                      Site du patrimoine mondial de l&apos;UNESCO. Surexploitation de la nappe phréatique, désertification encerclante. Monitoring continu déployé depuis 2022.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-6 lg:mt-0 lg:justify-end">
                    {phareMetadata.map((chip) => (
                      <span
                        key={chip.label}
                        className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.08em] text-white/50 px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.03] transition-all duration-300 hover:border-sand hover:text-sand"
                      >
                        {chip.label}: {chip.value}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ═══════ ACTUALITÉS — Editorial Cards ═══════ */}
      <section id="actualites" className="py-24 md:py-32 bg-surface border-t border-wheat/50">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <RevealBlock>
                <p className="section-eyebrow">Actualités</p>
              </RevealBlock>
              <RevealBlock delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em]">
                  Derniers <span className="font-serif font-normal italic">rapports</span>
                </h2>
              </RevealBlock>
            </div>
            <RevealBlock delay="reveal-d2">
              <a
                href="#"
                className="inline-flex items-center gap-2 border border-wheat/50 text-steel px-5 py-2.5 rounded-lg font-display text-sm font-medium transition-all duration-300 hover:border-sand hover:text-sand"
              >
                Tous les articles
                <ArrowRight size={14} />
              </a>
            </RevealBlock>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-[5fr_3fr_3fr] gap-6">
            {stories.map((story, i) => (
              <RevealBlock key={story.title} delay={`reveal-d${i + 1}`}>
                <article className="group cursor-pointer bg-canvas border border-wheat/50 rounded-2xl overflow-hidden transition-transform duration-400 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-12px_rgba(28,25,23,0.06)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full aspect-[16/10] object-cover img-reveal"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <span className="absolute top-4 left-4 font-mono text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-white bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {story.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted mb-3">{story.date}</p>
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] leading-[1.3] mb-2 group-hover:text-sand transition-colors">
                      {story.title}
                    </h3>
                    <p className="text-sm text-steel leading-[1.6] line-clamp-3">{story.description}</p>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CONTACT — Split Layout ═══════ */}
      <section id="contact" className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          {/* Atmosphere side */}
          <div className="bg-gradient-to-br from-ink to-charcoal p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute -top-[20%] -right-[20%] w-[400px] h-[400px] rounded-full bg-radial from-sand/[0.08] to-transparent pointer-events-none" />

            <RevealBlock>
              <p className="section-eyebrow">Contact</p>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold text-white tracking-[-0.035em] leading-[1.1] mb-6">
                Engagez le <span className="font-serif font-normal italic">dialogue</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-white/40 max-w-[38ch] leading-[1.7] mb-10">
                Recherche, partenariat, demande d&apos;accès à la plateforme ou simple question — notre équipe répond sous 48 heures.
              </p>
            </RevealBlock>

            <RevealBlock delay="reveal-d3">
              <div className="flex flex-col gap-4">
                {[
                  { icon: Mail, text: 'contact@umbrella-libye.org' },
                  { icon: MapPin, text: 'Tripoli, Libye' },
                  { icon: Clock, text: 'Réponse sous 48h' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className="flex items-center gap-3 text-sm text-white/50">
                      <Icon size={16} className="text-sand flex-shrink-0" />
                      {item.text}
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>

          {/* Form side */}
          <div className="bg-canvas p-10 md:p-12 lg:p-16 flex flex-col justify-center">
            <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-steel">
                  Prénom
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-wheat/50 rounded-lg py-3 px-4 text-sm bg-surface text-ink transition-all duration-300 placeholder:text-muted"
                  placeholder="Votre prénom"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-steel">
                  Nom
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-wheat/50 rounded-lg py-3 px-4 text-sm bg-surface text-ink transition-all duration-300 placeholder:text-muted"
                  placeholder="Votre nom"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-steel">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full border border-wheat/50 rounded-lg py-3 px-4 text-sm bg-surface text-ink transition-all duration-300 placeholder:text-muted"
                  placeholder="vous@organisation.org"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-steel">
                  Organisation
                </label>
                <input
                  type="text"
                  className="w-full border border-wheat/50 rounded-lg py-3 px-4 text-sm bg-surface text-ink transition-all duration-300 placeholder:text-muted"
                  placeholder="Votre organisation"
                />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-steel">
                  Type de demande
                </label>
                <select className="w-full border border-wheat/50 rounded-lg py-3 px-4 text-sm bg-surface text-ink cursor-pointer appearance-none bg-[url('data:image/svg+xml,%3Csvg_xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22_width%3D%2212%22_height%3D%2212%22_viewBox%3D%220_0_24_24%22_fill%3D%22none%22_stroke%3D%22%2378716C%22_stroke-width%3D%222%22%3E%3Cpath_d%3D%22M6_9l6_6_6-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] pr-10">
                  <option>Demande d'information</option>
                  <option>Demande d'accès plateforme</option>
                  <option>Proposition de partenariat</option>
                  <option>Demande de données</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-steel">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full border border-wheat/50 rounded-lg py-3 px-4 text-sm bg-surface text-ink transition-all duration-300 resize-none placeholder:text-muted"
                  placeholder="Décrivez votre demande..."
                />
              </div>
              <div className="sm:col-span-2 mt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 bg-ink text-white px-6 py-3.5 rounded-lg font-display text-sm font-semibold relative overflow-hidden transition-transform duration-300 hover:shadow-[0_32px_64px_-16px_rgba(28,25,23,0.1)] active:scale-[0.97]"
                >
                  <span>Envoyer le message</span>
                  <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
