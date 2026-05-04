import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ArrowDown,
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Eye,
  FlaskConical,
  Users,
  Globe,
  Maximize2,
  Share2,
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
  { value: '1 770 km', label: 'Littoral méditerranéen' },
  { value: '90 %', label: 'Territoire aride' },
  { value: '87+', label: 'Espèces menacées' },
  { value: '5', label: 'Écorégions surveillées' },
];

/* ─── Stories ─── */
const stories = [
  {
    image: articleFezzan,
    category: 'Sur le Terrain',
    date: 'Sept. 2024',
    title: 'Le Fezzan face à la désertification',
    description:
      "Comment les communautés du sud libyen adaptent leurs pratiques agricoles face à l'avancée du désert — premiers résultats du programme de surveillance.",
  },
  {
    image: articleLittoral,
    category: 'Technique',
    date: 'Juil. 2024',
    title: 'Cartographier le littoral libyen',
    description:
      "Télédétection par satellite et drones pour évaluer l'érosion côtière sur 1 770 km de côtes méditerranéennes.",
  },
  {
    image: articleEau,
    category: 'Analyse',
    date: 'Mai 2024',
    title: "L'eau, enjeu central de la Libye",
    description:
      'Les nappes phréatiques de Libye sous surveillance — premiers indicateurs de la qualité et de la disponibilité des ressources en eau.',
  },
];

/* ─── Axes d'Action ─── */
const axesAction = [
  {
    icon: Eye,
    title: 'Surveillance Environnementale',
    description:
      "Collecte et analyse continue des données sur la dégradation des terres, la qualité de l'eau et l'état de la biodiversité à travers les écorégions libyennes.",
  },
  {
    icon: FlaskConical,
    title: 'Recherche & Analyse',
    description:
      'Traitement avancé des données environnementales par télédétection, SIG et modélisation prédictive pour éclairer les décisions politiques.',
  },
  {
    icon: Users,
    title: 'Formation & Capacités',
    description:
      "Renforcement des compétences des institutions libyennes et des communautés locales en matière de suivi environnemental et de gestion durable des terres.",
  },
  {
    icon: Globe,
    title: 'Partenariats & Coordination',
    description:
      "Articulation entre les acteurs nationaux, régionaux et internationaux pour maximiser l'impact du programme et le partage des connaissances.",
  },
];

/* ─── Projet Phare Metadata ─── */
const phareMetadata = [
  { label: 'Région', value: 'Sud-Ouest, Fezzan' },
  { label: 'Superficie', value: '~15 km²' },
  { label: 'Enjeu principal', value: 'Surexploitation des nappes' },
  { label: 'Suivi depuis', value: '2022 – Présent' },
];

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
    <div className="bg-white text-black font-sans antialiased">
      {/* Toast */}
      <div className={`toast ${toastVisible ? 'show' : ''}`}>{toastMessage}</div>

      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section id="hero" className="relative h-screen overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Désert libyen"
            className="w-full h-full object-cover opacity-60 animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-20 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="animate-fade-up" style={{ opacity: 0, animationDelay: '0.3s' }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50 mb-4">
              Programme UMBRELLA &middot; Surveillance Environnementale
            </p>
          </div>
          <h1
            className="font-serif text-5xl md:text-7xl lg:text-[6.5rem] font-normal text-white leading-[0.95] tracking-tight animate-fade-up"
            style={{ opacity: 0, animationDelay: '0.5s' }}
          >
            Préserver
            <br />
            <em className="text-white/80">les Terres</em>
            <br />
            de Libye
          </h1>
          <div
            className="mt-6 md:mt-8 max-w-2xl animate-fade-up"
            style={{ opacity: 0, animationDelay: '0.65s' }}
          >
            <p className="text-white/50 text-sm md:text-base font-light leading-relaxed">
              Un programme du FEM et du PNUE dédié à la surveillance et à la protection des écosystèmes
              uniques de la Libye — du désert saharien à la côte méditerranéenne.
            </p>
          </div>
          <div
            className="mt-8 flex items-center gap-6 animate-fade-up"
            style={{ opacity: 0, animationDelay: '0.8s' }}
          >
            <button
              onClick={() => scrollTo('#about')}
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] hover:bg-white/90 transition-colors duration-300"
            >
              Explorer le Programme
              <ArrowDown size={14} />
            </button>
            <button
              onClick={() => scrollTo('#axes')}
              className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] hover:bg-white/10 transition-colors duration-300"
            >
              Notre Approche
            </button>
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-8 right-6 md:right-12 animate-fade-up"
            style={{ opacity: 0, animationDelay: '1s' }}
          >
            <div className="flex flex-col items-center gap-2">
              <span
                className="text-[9px] uppercase tracking-[0.2em] text-white/30"
                style={{ writingMode: 'vertical-rl' }}
              >
                Scroll
              </span>
              <div className="w-px h-12 bg-white/20 relative overflow-hidden">
                <div className="w-full h-1/2 bg-white/60 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ STATS BAR ═══════ */}
      <section className="border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-black/10">
            {stats.map((stat) => (
              <div key={stat.label} className="py-8 px-4 text-center">
                <p className="font-serif text-3xl md:text-4xl tracking-tight">{stat.value}</p>
                <p className="text-[11px] uppercase tracking-[0.15em] text-black/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section id="about" className="bg-black text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Image */}
            <div className="relative">
              <div className="overflow-hidden">
                <img
                  src={aboutImage}
                  alt="Terre craquelée — dégradation des sols en Libye"
                  className="w-full h-[500px] md:h-[650px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 border border-white/10 p-4 md:p-6 bg-black">
                <p className="font-serif text-3xl md:text-4xl">2022</p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-white/40 mt-1">
                  Lancement du Programme
                </p>
              </div>
            </div>

            {/* Text */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-4">
                À Propos
              </p>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-8">
                Le Programme
                <br />
                <em>en Libye</em>
              </h2>
              <div className="space-y-5 text-sm font-light leading-relaxed text-white/60">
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

              {/* Technologies */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 mb-4">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Télédétection', 'SIG Open Source', 'Capteurs IoT', 'Drones', 'ADN environnemental'].map(
                    (tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 border border-white/10 text-[11px] text-white/50"
                      >
                        {tool}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Engagements */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 mb-4">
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
                      <span className="text-[11px] text-white/30">{item.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ ACTUALITÉS ═══════ */}
      <section id="actualites" className="py-20 md:py-32 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-3">
                Actualités
              </p>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight">Dernières Nouvelles</h2>
            </div>
            <a
              href="#"
              className="text-[11px] font-semibold uppercase tracking-[0.15em] text-black/50 hover:text-black transition-colors flex items-center gap-2"
            >
              Tous les Articles
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story) => (
              <article key={story.title} className="group cursor-pointer">
                <div className="overflow-hidden mb-5">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full aspect-[4/3] object-cover img-reveal"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-black/40">
                    {story.category}
                  </span>
                  <span className="text-black/20">&middot;</span>
                  <span className="text-[10px] text-black/30">{story.date}</span>
                </div>
                <h3 className="font-serif text-xl tracking-tight mb-2 group-hover:text-black/60 transition-colors">
                  {story.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-black/50">{story.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ PROJET PHARE ═══════ */}
      <section className="py-20 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-3">
            Projet Phare
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-14">
            L&apos;Oasis de Ghadames
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="overflow-hidden">
              <img
                src={projetPhare}
                alt="Oasis de Ghadames — vue aérienne"
                className="w-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div>
              <h3 className="font-serif text-3xl tracking-tight mb-2">Un écosystème sous pression</h3>
              <p className="text-sm text-black/40 mb-8">Fezzan, Libye — 2024</p>

              <div className="grid grid-cols-2 gap-6 mb-10">
                {phareMetadata.map((item) => (
                  <div key={item.label} className="border-t border-black/10 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-black/30 mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm font-light leading-relaxed text-black/60 border-t border-black/10 pt-8">
                <p>
                  L&apos;oasis de Ghadames, classée au patrimoine mondial de l&apos;UNESCO, abrite un
                  écosystème unique au cœur du Sahara libyen. Ses palmeraies, alimentées par des nappes
                  phréatiques profondes, constituent un îlot de biodiversité dans un environnement extrême.
                </p>
                <p>
                  Cependant, la surexploitation des ressources en eau et la remontée de la salinité menacent
                  cet équilibre fragile. Depuis 2022, le programme UMBRELLA y déploie des capteurs de
                  qualité de l&apos;eau et du sol pour suivre l&apos;évolution de ces paramètres critiques.
                </p>
                <p>
                  Les données collectées permettent de modéliser l&apos;impact des prélèvements sur les
                  nappes et d&apos;anticiper les risques pour la survie de cet écosystème millénaire.
                </p>
              </div>

              <div className="mt-8 flex gap-3">
                <button className="px-6 py-3 bg-black text-white text-[11px] font-semibold uppercase tracking-[0.15em] hover:bg-black/80 transition-colors flex items-center gap-2">
                  <Maximize2 size={14} />
                  Voir les Données
                </button>
                <button className="px-6 py-3 border border-black/20 text-[11px] font-semibold uppercase tracking-[0.15em] hover:bg-black hover:text-white transition-all flex items-center gap-2">
                  <Share2 size={14} />
                  Partager
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ AXES D'ACTION ═══════ */}
      <section id="axes" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-3">
              Axes d&apos;Action
            </p>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
              Nos Domaines d&apos;Intervention
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-px bg-black/10">
            {axesAction.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-white p-8 group hover:bg-black hover:text-white transition-colors duration-500 cursor-pointer"
                >
                  <Icon
                    size={28}
                    className="text-black/40 group-hover:text-white/60 transition-colors mb-6"
                  />
                  <h3 className="font-serif text-xl tracking-tight mb-3">{service.title}</h3>
                  <p className="text-sm font-light leading-relaxed text-black/50 group-hover:text-white/50 transition-colors">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ CONTACT ═══════ */}
      <section id="contact" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-3">
                Nous Contacter
              </p>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-8">
                Contribuez au
                <br />
                Programme
              </h2>
              <p className="text-sm font-light leading-relaxed text-black/50 mb-10">
                Vous représentez une institution, un organisme de recherche ou une organisation ?
                Contactez-nous pour explorer les possibilités de collaboration.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', value: 'contact@umbrella-libye.org' },
                  { icon: MapPin, label: 'Basé à', value: 'Tripoli, Libye' },
                  { icon: Clock, label: 'Délai de réponse', value: 'Sous 48 heures' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-10 h-10 border border-black/10 flex items-center justify-center">
                        <Icon size={16} className="text-black/40" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.15em] text-black/30">{item.label}</p>
                        <p className="text-sm">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-10 pt-8 border-t border-black/10">
                <p className="text-[10px] uppercase tracking-[0.15em] text-black/30 mb-4">Suivez-nous</p>
                <div className="flex gap-4">
                  {[
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Twitter, label: 'Twitter' },
                    { icon: Youtube, label: 'YouTube' },
                    { icon: Facebook, label: 'Facebook' },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href="#"
                        className="w-10 h-10 border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                      >
                        <Icon size={16} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.15em] text-black/30 mb-2 block">
                      Prénom
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full border-b border-black/10 py-3 text-sm bg-transparent transition-colors duration-300 placeholder:text-black/20"
                      placeholder="Mohamed"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.15em] text-black/30 mb-2 block">
                      Nom
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full border-b border-black/10 py-3 text-sm bg-transparent transition-colors duration-300 placeholder:text-black/20"
                      placeholder="Al-Fassi"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.15em] text-black/30 mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full border-b border-black/10 py-3 text-sm bg-transparent transition-colors duration-300 placeholder:text-black/20"
                    placeholder="vous@organisation.org"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.15em] text-black/30 mb-2 block">
                    Organisation
                  </label>
                  <input
                    type="text"
                    className="w-full border-b border-black/10 py-3 text-sm bg-transparent transition-colors duration-300 placeholder:text-black/20"
                    placeholder="Nom de votre organisation"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.15em] text-black/30 mb-2 block">
                    Type de Demande
                  </label>
                  <select className="w-full border-b border-black/10 py-3 text-sm bg-transparent text-black/60 cursor-pointer">
                    <option>Partenariat</option>
                    <option>Recherche</option>
                    <option>Média</option>
                    <option>Demande générale</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.15em] text-black/30 mb-2 block">
                    Votre Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full border-b border-black/10 py-3 text-sm bg-transparent transition-colors duration-300 resize-none placeholder:text-black/20"
                    placeholder="Décrivez votre demande, vos questions ou votre intérêt pour le programme..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-4 text-[11px] font-semibold uppercase tracking-[0.15em] hover:bg-black/80 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  Envoyer la Demande
                  <ArrowRight size={14} />
                </button>

                <p className="text-[11px] text-black/30 text-center">Réponse sous 48 heures</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
