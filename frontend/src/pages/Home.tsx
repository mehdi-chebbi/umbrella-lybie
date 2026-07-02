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
              This platform was developed under the Umbrella Project, an initiative funded by the Global Environment Facility (GEF) and implemented by the United Nations Environment Programme (UNEP). It is dedicated to monitoring land degradation and tracking progress towards achieving Land Degradation Neutrality (LDN) in Libya.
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

      {/* ═══════ ABOUT THE PROJECT ═══════ */}
      <section className="relative bg-canvas py-20 md:py-28 overflow-hidden">
        {/* Subtle radial glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-radial from-sand/[0.04] to-transparent pointer-events-none" />

        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-14">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left column — label */}
            <div className="lg:col-span-4">
              <RevealBlock>
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-4">
                  About the Project
                </p>
              </RevealBlock>
              <RevealBlock delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-ink">
                  Strengthening <span className="font-serif font-normal italic text-earth">LDN</span> in Libya
                </h2>
              </RevealBlock>
            </div>

            {/* Right column — content */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <RevealBlock delay="reveal-d1">
                <p className="text-base text-steel leading-[1.8]">
                  The Umbrella Project is a national initiative aimed at strengthening the country's institutional and technical capacities to support informed decision-making and effective implementation of actions towards Land Degradation Neutrality (LDN). The project is implemented by the Ministry of Agriculture and Livestock and Marine Resources (MALMR), with technical support from the Sahara and Sahel Observatory (OSS).
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-steel leading-[1.8]">
                  Libya ratified the United Nations Convention to Combat Desertification (UNCCD) on July 22, 1996, and has been a Party to the Convention since it entered into force on 26 December 1996. Since then, the Republic of Libya has demonstrated its commitment to addressing land degradation through a range of government-led programmes and projects supported by international partners, including the GEF and UNDP. In line with the 2030 Agenda for Sustainable Development and the UNCCD Strategic Framework 2018-2030, Libya has committed to achieving LDN as a key objective for sustainable land management and environmental resilience.
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d3">
                <p className="text-base text-steel leading-[1.8]">
                  The Umbrella Project supports establishing this national platform to enhance the monitoring, assessment, and reporting of LDN-related indicators and strengthen national capacities for evidence-based decision-making. The platform provides a range of tools and resources designed to:
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d4">
                <ul className="flex flex-col gap-4">
                  {[
                    'Improve the accuracy and efficiency of land degradation monitoring and assessment',
                    'Support land-use planning and sustainable land management practices',
                    'Facilitate national and international reporting obligations, including those under the UNCCD',
                    'Strengthen decision-making processes aimed at achieving and maintaining LDN in Libya',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 group">
                      <span className="mt-2.5 w-[6px] h-[6px] rounded-full bg-sand flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-sm text-steel leading-[1.7]">{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealBlock>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-wheat/50 to-transparent" />
      </section>

      {/* ═══════ UNCCD ENGAGEMENT ═══════ */}
      <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
          <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
            <div className="p-8 md:p-12 lg:p-16">
              <RevealBlock>
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-8 h-[2px] bg-sand" />
                  <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                    Box 1
                  </p>
                </div>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-8">
                  Libya's engagement with the <span className="font-serif font-normal italic text-earth">UNCCD</span>
                </h2>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-steel leading-[1.8] mb-6 max-w-[72ch]">
                  Libya has been a Party to the UNCCD since 1998 and has progressively strengthened its engagement through national reporting, land degradation monitoring, and the integration of Land Degradation Neutrality (LDN) principles into its environmental management efforts. Despite challenges related to institutional capacity and prolonged political instability, the country has demonstrated renewed commitment to meeting its obligations under the Convention and improving sustainable land management.
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d3">
                <p className="text-base text-steel leading-[1.8] max-w-[72ch]">
                  Libya's engagement with the UNCCD focuses on addressing the country's major environmental challenges, including desertification, land degradation, recurrent drought, and the sustainable management of fragile dryland ecosystems. Over 90% of Libya consists of arid and hyper-arid environments; combating land degradation remains thus a national priority closely linked to food security, water resource management, biodiversity conservation, and climate resilience.
                </p>
              </RevealBlock>
            </div>

            {/* Image placeholder */}
            <RevealBlock delay="reveal-d4">
              <div className="relative h-56 md:h-72 lg:h-80 bg-ink/5 border-t border-wheat/30">
                <div className="absolute inset-0 flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-wheat/60 flex items-center justify-center">
                    <Globe size={18} className="text-wheat" />
                  </div>
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                    Image placeholder
                  </span>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ═══════ LAND DEGRADATION IN LIBYA ═══════ */}
      <section className="relative bg-canvas py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
          <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
            <div className="p-8 md:p-12 lg:p-16">
              <RevealBlock>
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-8 h-[2px] bg-sand" />
                  <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                    Box 2
                  </p>
                </div>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-8">
                  Land degradation in <span className="font-serif font-normal italic text-earth">Libya</span>
                </h2>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-steel leading-[1.8] mb-10 max-w-[72ch]">
                  Land degradation is one of Libya's most significant environmental challenges, driven by the country's predominantly arid climate, limited natural resources, and increasing human pressures. With approximately 90-95% of its territory classified as desert, productive land is confined to a narrow Mediterranean coastal belt and a few inland oases, making these areas particularly vulnerable to degradation. Consequently, protecting land resources is essential for ensuring food security, conserving biodiversity, safeguarding water resources, and enhancing resilience to climate change.
                </p>
              </RevealBlock>

              {/* Main drivers */}
              <RevealBlock delay="reveal-d3">
                <h3 className="font-display text-lg font-bold text-ink mb-6 flex items-center gap-3">
                  <span className="w-5 h-px bg-sand" />
                  Main drivers
                </h3>
              </RevealBlock>

              <RevealBlock delay="reveal-d3">
                <p className="text-base text-steel leading-[1.8] mb-6 max-w-[72ch]">
                  Land degradation in Libya results from a combination of natural and anthropogenic factors, including:
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d4">
                <ul className="flex flex-col gap-4 mb-12">
                  {[
                    'Desertification and sand encroachment, which threaten agricultural lands, infrastructure, and settlements, particularly along the northern coastal zone and around oasis systems.',
                    'Prolonged and recurrent droughts, reducing vegetation cover, soil moisture, and agricultural productivity.',
                    'Wind erosion, one of the country\'s most widespread degradation processes, affecting large areas of exposed soils in arid and semi-arid regions.',
                    'Water scarcity and groundwater overexploitation, leading to declining water tables, soil degradation, and increasing pressure on irrigated agriculture.',
                    'Soil salinization, particularly in irrigated coastal areas and oases, caused by inappropriate irrigation practices, seawater intrusion, and poor drainage.',
                    'Overgrazing, especially in rangelands, resulting in vegetation loss, soil compaction, and reduced ecosystem productivity.',
                    'Unsustainable agricultural practices, including cultivation of marginal lands and inadequate soil conservation measures.',
                    'Urban expansion and infrastructure development, contributing to the loss and fragmentation of fertile agricultural land.',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 group">
                      <span className="mt-2.5 w-[6px] h-[6px] rounded-full bg-sand flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-sm text-steel leading-[1.7]">{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealBlock>

              {/* Main forms */}
              <RevealBlock delay="reveal-d3">
                <h3 className="font-display text-lg font-bold text-ink mb-6 flex items-center gap-3">
                  <span className="w-5 h-px bg-sand" />
                  Main forms of land degradation
                </h3>
              </RevealBlock>

              <RevealBlock delay="reveal-d4">
                <p className="text-base text-steel leading-[1.8] mb-6 max-w-[72ch]">
                  The principal forms of land degradation observed in Libya include:
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d4">
                <ul className="flex flex-col gap-3">
                  {[
                    'Wind erosion',
                    'Water erosion in localized mountainous and coastal areas',
                    'Soil salinization',
                    'Declining vegetation cover and rangeland degradation',
                    'Sand dune movement and desert encroachment',
                    'Loss of soil fertility and organic matter',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 group">
                      <span className="mt-2.5 w-[6px] h-[6px] rounded-full bg-earth flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-sm text-steel leading-[1.7]">{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealBlock>
            </div>

            {/* Image placeholder */}
            <RevealBlock delay="reveal-d4">
              <div className="relative h-56 md:h-72 lg:h-80 bg-ink/5 border-t border-wheat/30">
                <div className="absolute inset-0 flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-wheat/60 flex items-center justify-center">
                    <Globe size={18} className="text-wheat" />
                  </div>
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                    Image placeholder
                  </span>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ═══════ LDN PLATFORM ROLE — Split Dark/Light ═══════ */}
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          {/* Dark side — visual panel */}
          <div className="bg-ink text-white p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute -bottom-1/3 -left-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

            <RevealBlock>
              <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-6">
                National LDN Platform — Libya
              </p>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-[-0.04em] leading-[0.9] text-white mb-8">
                The role of
                <br />
                the <span className="font-serif font-normal italic text-sand">LDN</span>
                <br />
                platform
              </h2>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-white/50 max-w-[34ch] leading-[1.7]">
                The Libya LDN Platform serves as a centralized system for monitoring land degradation, integrating environmental, geospatial, and hydrological data into a single access point.
              </p>
            </RevealBlock>

            {/* Terminal-style data display */}
            <RevealBlock delay="reveal-d3">
              <div className="mt-10 bg-white/[0.04] border border-white/[0.06] rounded-xl overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06]">
                  <div className="w-[7px] h-[7px] rounded-full bg-white/10" />
                  <div className="w-[7px] h-[7px] rounded-full bg-white/10" />
                  <div className="w-[7px] h-[7px] rounded-full bg-earth animate-live-blink" />
                  <span className="font-mono text-[0.5625rem] uppercase tracking-[0.15em] text-white/30 ml-2">
                    ldn-platform — data integration
                  </span>
                </div>
                <div className="p-5 font-mono text-[0.6875rem] leading-[2.2] text-white/40">
                  <div className="flex gap-3">
                    <span className="text-sand">▸</span>
                    <span className="text-white/60">monitoring</span>
                    <span className="text-white/35">land-degradation</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-sand">▸</span>
                    <span className="text-white/60">geospatial</span>
                    <span className="text-white/35">22-regions</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-sand">▸</span>
                    <span className="text-white/60">indicators</span>
                    <span className="text-white/35">SDG 15.3.1</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-sand">▸</span>
                    <span className="text-white/60">status</span>
                    <span className="text-earth">active</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-sand">&gt;</span>
                    <span className="inline-block w-[6px] h-[12px] bg-sand animate-cursor-blink align-middle ml-0.5" />
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Light side — content */}
          <div className="bg-canvas p-10 md:p-12 lg:p-16 flex flex-col justify-center">
            <RevealBlock>
              <p className="section-eyebrow">Platform capabilities</p>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <p className="text-base text-steel max-w-[48ch] leading-[1.8] mb-8">
                Through automated processes, the platform provides access to data and information resources aligned with the strategic objectives and reporting indicators of the United Nations Convention to Combat Desertification (UNCCD). In doing so, it contributes to:
              </p>
            </RevealBlock>

            <div className="flex flex-col gap-3">
              {[
                { num: '01', text: 'Improving the accuracy of land degradation monitoring at both national and regional levels.' },
                { num: '02', text: 'Supporting sustainable land-use planning and agricultural management.' },
                { num: '03', text: 'Facilitating the measurement and reporting of progress towards Land Degradation Neutrality (LDN) through Sustainable Development Goal (SDG) Indicator 15.3.1.' },
                { num: '04', text: 'Strengthening evidence-based decision-making for environmental policies and land restoration strategies.' },
              ].map((item, i) => (
                <RevealBlock key={i} delay={`reveal-d${i + 2}`}>
                  <div className="flex items-start gap-4 p-4 bg-surface border border-wheat/50 rounded-lg transition-transform duration-300 hover:translate-x-1.5 hover:border-sand-light">
                    <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[2.5rem] pt-0.5">{item.num}</span>
                    <span className="text-sm text-steel leading-[1.6]">{item.text}</span>
                  </div>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock delay="reveal-d4">
              <p className="mt-8 text-sm text-steel/70 max-w-[48ch] leading-[1.8] border-l-2 border-sand/30 pl-4">
                By transforming data into actionable information, the platform enables stakeholders in Libya involved in combating desertification and promoting sustainable land management to better understand land degradation dynamics and implement effective measures towards achieving Land Degradation Neutrality (LDN).
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ═══════ UMBRELLA PROJECT IN LIBYA ═══════ */}
      <section className="relative bg-ink text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-14">
          {/* Image placeholder */}
          <RevealBlock>
            <div className="relative h-56 md:h-72 lg:h-80 bg-white/[0.03] border border-white/[0.06] rounded-2xl mb-16">
              <div className="absolute inset-0 flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
                  <Globe size={18} className="text-white/30" />
                </div>
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/30">
                  Image placeholder
                </span>
              </div>
            </div>
          </RevealBlock>

          {/* Heading */}
          <RevealBlock>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-sand" />
              <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                The Umbrella Project
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay="reveal-d1">
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] mb-12">
              The Umbrella project in <span className="font-serif font-normal italic text-sand">Libya</span>
            </h2>
          </RevealBlock>

          {/* Overall Objective */}
          <RevealBlock delay="reveal-d1">
            <h3 className="font-display text-lg font-bold mb-6 flex items-center gap-3">
              <span className="w-5 h-px bg-sand" />
              Overall Objective
            </h3>
          </RevealBlock>

          <RevealBlock delay="reveal-d2">
            <p className="text-base text-white/60 leading-[1.8] mb-12 max-w-[72ch]">
              The Umbrella Project aims to strengthen the institutional and professional capacities of participating countries to improve monitoring and reporting under the United Nations Convention to Combat Desertification (UNCCD). The project seeks to support African countries in achieving and sustaining global environmental protection goals.
            </p>
          </RevealBlock>

          {/* Objectives and Key Actions */}
          <RevealBlock delay="reveal-d1">
            <h3 className="font-display text-lg font-bold mb-6 flex items-center gap-3">
              <span className="w-5 h-px bg-sand" />
              Objectives and Key Actions of the Umbrella Project in Libya
            </h3>
          </RevealBlock>

          <RevealBlock delay="reveal-d2">
            <p className="text-base text-white/60 leading-[1.8] mb-6 max-w-[72ch]">
              The Umbrella Project is currently one of the main international initiatives supporting Libya's implementation of the UNCCD, particularly for preparing the country's 2026 National Report and strengthening national capacities for monitoring land degradation and achieving Land Degradation Neutrality (LDN).
            </p>
          </RevealBlock>

          <RevealBlock delay="reveal-d3">
            <p className="text-base text-white/60 leading-[1.8] mb-6 max-w-[72ch]">
              Led by the Ministry of Agriculture and Livestock and Marine Resources, with technical support from the Sahara and Sahel Observatory (OSS), the Umbrella Project aims to support Libya in fulfilling its commitments under the UNCCD.
            </p>
          </RevealBlock>

          <RevealBlock delay="reveal-d4">
            <p className="text-base text-white/60 leading-[1.8] mb-12 max-w-[72ch]">
              This support is provided through the establishment of a permanent Land Degradation Neutrality (LDN) monitoring and reporting mechanism, as well as the implementation of actions aimed at maintaining and enhancing the quality and quantity of land resources to achieve LDN.
            </p>
          </RevealBlock>

          {/* Actors and beneficiaries */}
          <RevealBlock delay="reveal-d1">
            <h3 className="font-display text-lg font-bold mb-6 flex items-center gap-3">
              <span className="w-5 h-px bg-sand" />
              Actors and beneficiaries
            </h3>
          </RevealBlock>

          <RevealBlock delay="reveal-d2">
            <p className="text-base text-white/60 leading-[1.8] mb-6 max-w-[72ch]">
              The main actors and beneficiaries of the Umbrella project are primarily members of the National Committee to Combat Desertification (CNLCD), which is Libya's primary inter-ministerial body mandated to implement and coordinate the UN Convention to Combat Desertification (UNCCD). This Committee is led by the Ministry of Agriculture and Livestock and Marine Resources of Libya.
            </p>
          </RevealBlock>

          <RevealBlock delay="reveal-d3">
            <p className="text-base text-white/60 leading-[1.8] mb-8 max-w-[72ch]">
              The Committee comprises a spectrum of relevant stakeholders from other ministries, authorities, and agencies involved in the key sectors of sustainable land management, notably environment, agriculture, land management, land use planning, and development control.
            </p>
          </RevealBlock>

          <RevealBlock delay="reveal-d3">
            <p className="text-sm text-white/40 leading-[1.7] mb-10">
              A non-exhaustive list is provided below.
            </p>
          </RevealBlock>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Direct beneficiaries */}
            <RevealBlock delay="reveal-d2">
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-8">
                <h4 className="font-display text-base font-bold text-sand mb-6">Direct beneficiaries</h4>
                <ul className="flex flex-col gap-3">
                  {[
                    'Ministry of Agriculture and Livestock and Marine Resources',
                    'Ministry of Environment',
                    'National UNCCD Focal Point',
                    'National Steering Committee',
                    'Water authorities',
                    'Forestry and rangeland departments',
                    'Agricultural research institutes',
                    'Universities and research institutions',
                    'Municipal authorities',
                    'Civil society organizations',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 group">
                      <span className="mt-2.5 w-[5px] h-[5px] rounded-full bg-sand flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-sm text-white/60 leading-[1.6]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>

            {/* Indirect beneficiaries */}
            <RevealBlock delay="reveal-d3">
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-8">
                <h4 className="font-display text-base font-bold text-earth mb-6">Indirect beneficiaries</h4>
                <ul className="flex flex-col gap-3">
                  {[
                    'Farmers and agricultural producers',
                    'Pastoralists and livestock keepers',
                    'Rural communities living in drought-prone and degraded areas',
                    'Local communities dependent on natural resources',
                    'Women and youth, whose participation is explicitly promoted throughout the project',
                    'Civil society organizations and NGOs',
                    'National decision-makers and planners',
                    'Development partners supporting sustainable land management and climate resilience',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 group">
                      <span className="mt-2.5 w-[5px] h-[5px] rounded-full bg-earth flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-sm text-white/60 leading-[1.6]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          </div>
        </div>

        {/* Image placeholder */}
        <RevealBlock>
          <div className="relative h-56 md:h-72 lg:h-80 bg-white/[0.03] border border-white/[0.06] rounded-2xl mt-16">
            <div className="absolute inset-0 flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
                <Globe size={18} className="text-white/30" />
              </div>
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/30">
                Image placeholder
              </span>
            </div>
          </div>
        </RevealBlock>
      </section>

      <Footer />
    </div>
  );
}
