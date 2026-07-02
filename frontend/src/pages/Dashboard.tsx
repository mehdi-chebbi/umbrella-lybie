import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Globe, BarChart3 } from 'lucide-react';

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

function RevealBlock({ children, delay = '' }: { children: React.ReactNode; delay?: string }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''} ${delay}`}>
      {children}
    </div>
  );
}

const strategicObjectives = [
  {
    code: 'SO 1',
    title: 'Ecosystems',
    subtitle: 'Improve the condition of affected ecosystems, combat desertification/land degradation, promote sustainable land management, and contribute to Land Degradation Neutrality (LDN)',
    indicators: [
      'SO 1-1 – Trends in land cover (or land use/land cover)',
      'SO 1-2 – Trends in land productivity or land functioning',
      'SO 1-3 – Trends in above- and below-ground carbon stocks',
      'SO 1-4 – Proportion of degraded land over total land area (SDG Indicator 15.3.1)',
    ],
  },
  {
    code: 'SO 2',
    title: 'People',
    subtitle: 'Improve the living conditions of affected populations',
    indicators: [
      'SO 2-1 – Trends in the proportion of the population living below the relative poverty line or experiencing income inequality in affected areas',
      'SO 2-2 – Trends in access to safe drinking water in affected areas',
      'SO 2-3 – Trends in the proportion of the population exposed to land degradation, disaggregated by sex',
    ],
  },
  {
    code: 'SO 3',
    title: 'Drought',
    subtitle: 'Mitigate, adapt to, and manage the effects of drought to enhance resilience',
    indicators: [
      'SO 3-1 – Trends in the proportion of land affected by drought relative to the total land area',
      'SO 3-2 – Trends in the proportion of the population exposed to drought',
      'SO 3-3 – Trends in the degree of vulnerability to drought',
    ],
  },
  {
    code: 'SO 4',
    title: 'Global Environmental Benefits',
    subtitle: 'Generate global environmental benefits through the implementation of the Convention',
    indicators: [
      'SO 4-1 – Trends in above- and below-ground carbon stocks',
      'SO 4-2 – Trends in the abundance and distribution of selected species',
      'SO 4-3 – Trends in the coverage of protected areas within Key Biodiversity Areas (KBAs)',
    ],
  },
  {
    code: 'SO 5',
    title: 'Resources & Partnerships',
    subtitle: 'Mobilize substantial and additional financial and non-financial resources to support the implementation of the Convention by building effective partnerships at the global and national levels',
    indicators: [
      'SO 5-1 – Bilateral and multilateral public resources',
      'SO 5-2 – Domestic public resources',
      'SO 5-3 – International and domestic private resources',
      'SO 5-4 – Technology transfer',
      'SO 5-5 – Future support for activities related to the implementation of the Convention',
    ],
  },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'ldn' | 'prais'>('ldn');

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Navbar variant="solid" />

      <main className="flex-1">
        {/* ═══════ TAB BAR ═══════ */}
        <section className="bg-surface border-b border-wheat/50">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
            <div className="flex gap-0">
              <button
                onClick={() => setActiveTab('ldn')}
                className={`relative font-mono text-[0.75rem] font-medium uppercase tracking-[0.1em] px-6 py-4 transition-colors duration-300 ${
                  activeTab === 'ldn' ? 'text-sand' : 'text-steel hover:text-ink'
                }`}
              >
                Libya LDN Dashboard
                <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-sand transition-all duration-300 ${activeTab === 'ldn' ? 'opacity-100' : 'opacity-0'}`} />
              </button>
              <button
                onClick={() => setActiveTab('prais')}
                className={`relative font-mono text-[0.75rem] font-medium uppercase tracking-[0.1em] px-6 py-4 transition-colors duration-300 ${
                  activeTab === 'prais' ? 'text-sand' : 'text-steel hover:text-ink'
                }`}
              >
                PRAIS Dashboard for Libya
                <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-sand transition-all duration-300 ${activeTab === 'prais' ? 'opacity-100' : 'opacity-0'}`} />
              </button>
            </div>
          </div>
        </section>

        {activeTab === 'ldn' && (
          <>
            {/* ═══════ LDN HERO — Split Dark/Light ═══════ */}
            <section className="relative overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Dark side */}
                <div className="bg-ink text-white p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute -top-1/3 -right-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

                  <RevealBlock>
                    <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-6">
                      LDN Dashboard in Libya
                    </p>
                  </RevealBlock>

                  <RevealBlock delay="reveal-d1">
                    <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-white mb-4">
                      Land Degradation and <span className="font-serif font-normal italic text-sand">SDG Indicator 15.3.1</span>
                    </h1>
                  </RevealBlock>

                  <RevealBlock delay="reveal-d2">
                    <p className="text-base text-white/60 leading-[1.8] max-w-[44ch]">
                      Analyze SDG Indicator 15.3.1, explore trends, and assess progress towards achieving Land Degradation Neutrality (LDN) in Libya.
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
                          ldn-dashboard — indicators
                        </span>
                      </div>
                      <div className="p-5 font-mono text-[0.6875rem] leading-[2.2] text-white/40">
                        <div className="flex gap-3">
                          <span className="text-sand">▸</span>
                          <span className="text-white/60">SO-1</span>
                          <span className="text-white/35">ecosystems</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-sand">▸</span>
                          <span className="text-white/60">SO-2</span>
                          <span className="text-white/35">people</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-sand">▸</span>
                          <span className="text-white/60">SO-3</span>
                          <span className="text-white/35">drought</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-sand">▸</span>
                          <span className="text-white/60">SO-4</span>
                          <span className="text-white/35">env-benefits</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-sand">▸</span>
                          <span className="text-white/60">SO-5</span>
                          <span className="text-white/35">resources</span>
                        </div>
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
                  <RevealBlock delay="reveal-d1">
                    <p className="text-base text-steel leading-[1.8] mb-6 max-w-[48ch]">
                      The Dashboard provides interactive data visualization tools for monitoring land degradation across Libya. It enables users to explore, analyze, and interpret key indicators related to Land Degradation Neutrality (LDN) and SDG Indicator 15.3.1.
                    </p>
                  </RevealBlock>

                  <RevealBlock delay="reveal-d2">
                    <p className="text-base text-steel leading-[1.8] mb-6 max-w-[48ch]">
                      It also offers access to thematic resources aligned with the five Strategic Objectives (SOs) of the United Nations Convention to Combat Desertification (UNCCD), providing a structured and relevant framework for understanding land degradation dynamics and supporting policy development.
                    </p>
                  </RevealBlock>

                  <RevealBlock delay="reveal-d3">
                    <p className="text-base text-steel leading-[1.8] max-w-[48ch]">
                      Through dynamic charts, comparison tools, and interactive visualizations, the Dashboard supports evidence-based analysis and facilitates informed decision-making at the local, regional, and national levels.
                    </p>
                  </RevealBlock>
                </div>
              </div>
            </section>

            {/* ═══════ BOX 5: STRATEGIC OBJECTIVES ═══════ */}
            <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
              <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
                <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
                  <div className="p-8 md:p-12 lg:p-16">
                    <RevealBlock>
                      <div className="flex items-center gap-3 mb-8">
                        <span className="w-8 h-[2px] bg-sand" />
                        <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                          Box 5
                        </p>
                      </div>
                    </RevealBlock>

                    <RevealBlock delay="reveal-d1">
                      <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-4">
                        Key Indicators Related to the Five UNCCD <span className="font-serif font-normal italic text-earth">Strategic Objectives</span>
                      </h2>
                    </RevealBlock>

                    <RevealBlock delay="reveal-d2">
                      <p className="text-base text-steel leading-[1.8] mb-12 max-w-[72ch]">
                        The Dashboard integrates a set of key indicators organized according to the UNCCD's Strategic Objectives (SOs). These indicators are used to monitor land degradation and support Land Degradation Neutrality (LDN) reporting:
                      </p>
                    </RevealBlock>

                    {/* Strategic Objectives */}
                    <div className="flex flex-col gap-10">
                      {strategicObjectives.map((so, i) => (
                        <RevealBlock key={i} delay={`reveal-d${(i % 4) + 1}`}>
                          <div className="border border-wheat/50 rounded-xl overflow-hidden">
                            {/* SO Header */}
                            <div className="bg-ink text-white p-5 md:p-6 flex items-start gap-4">
                              <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[3rem] flex-shrink-0 pt-0.5">
                                {so.code}
                              </span>
                              <div>
                                <h3 className="font-display text-base font-bold text-white mb-1 leading-[1.4]">{so.title}</h3>
                                <p className="text-sm text-white/50 leading-[1.7]">{so.subtitle}</p>
                              </div>
                            </div>
                            {/* Indicators */}
                            <div className="bg-canvas p-5 md:p-6">
                              <ul className="flex flex-col gap-3">
                                {so.indicators.map((ind, j) => (
                                  <li key={j} className="flex items-start gap-3 group">
                                    <span className="mt-2.5 w-[5px] h-[5px] rounded-full bg-sand flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                                    <span className="text-sm text-steel leading-[1.7]">{ind}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </RevealBlock>
                      ))}
                    </div>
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

                {/* Closing statement */}
                <RevealBlock delay="reveal-d4">
                  <p className="mt-10 text-base text-steel leading-[1.8] max-w-[72ch] border-l-2 border-sand/30 pl-4">
                    These Strategic Objectives directly contribute to Sustainable Development Goal (SDG) Target 15.3, with a particular emphasis on achieving Land Degradation Neutrality (LDN), strengthening drought resilience, and mobilizing financial and technical resources to support sustainable land management and ecosystem restoration.
                  </p>
                </RevealBlock>
              </div>
            </section>
          </>
        )}

        {activeTab === 'prais' && (
          <>
            {/* ═══════ PRAIS INTRO — Split Dark/Light ═══════ */}
            <section className="relative overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Dark side */}
                <div className="bg-ink text-white p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute -top-1/3 -right-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

                  <RevealBlock>
                    <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-6">
                      PRAIS Dashboard for Libya
                    </p>
                  </RevealBlock>

                  <RevealBlock delay="reveal-d1">
                    <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-white mb-8">
                      UNCCD <span className="font-serif font-normal italic text-sand">PRAIS4</span> Reporting
                    </h1>
                  </RevealBlock>

                  <RevealBlock delay="reveal-d2">
                    <p className="text-base text-white/60 leading-[1.8] max-w-[44ch]">
                      The Umbrella Project supports Parties in strengthening their national institutions and technical capacities to ensure the effective and timely preparation and submission of national reports to the United Nations Convention to Combat Desertification (UNCCD). To this end, the project provides technical support to UNCCD national focal points by equipping them with the tools necessary for data collection and the submission of national reports through the Performance Review and Assessment of Implementation System (PRAIS) reporting platform.
                    </p>
                  </RevealBlock>
                </div>

                {/* Light side */}
                <div className="bg-canvas p-10 md:p-12 lg:p-16 flex flex-col justify-center">
                  <RevealBlock delay="reveal-d1">
                    <p className="text-base text-steel leading-[1.8] max-w-[48ch]">
                      Presented below are some key highlights related to Strategic Objectives (SO) 1 to 5, submitted by Libya to the United Nations Convention to Combat Desertification (UNCCD) through the PRAIS4 platform.
                    </p>
                  </RevealBlock>
                </div>
              </div>
            </section>

            {/* ═══════ SO CARDS ═══════ */}
            <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
              <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
                <div className="flex flex-col gap-8">
                  {/* SO1 */}
                  <RevealBlock delay="reveal-d1">
                    <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
                      <div className="bg-ink text-white p-6 md:p-8">
                        <div className="flex items-start gap-4">
                          <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[3rem] flex-shrink-0 pt-0.5">SO1</span>
                          <h2 className="font-display text-base font-bold text-white leading-[1.5]">
                            To improve the condition of affected ecosystems, combat desertification/land degradation, promote sustainable land management, and contribute to land degradation neutrality.
                          </h2>
                        </div>
                      </div>
                      <div className="p-6 md:p-8 flex flex-col gap-6">
                        {/* SO 1-1 */}
                        <div>
                          <h3 className="font-display text-sm font-bold text-ink mb-3">SO 1-1 - Trends in land cover</h3>
                          <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                              <BarChart3 size={20} className="text-wheat" />
                            </div>
                            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                              Ajouter stat et graphique
                            </span>
                          </div>
                        </div>
                        {/* SO 1-2 */}
                        <div>
                          <h3 className="font-display text-sm font-bold text-ink mb-3">SO 1-2 - Trends in land productivity or functioning of the land</h3>
                          <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                              <BarChart3 size={20} className="text-wheat" />
                            </div>
                            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                              Ajouter stat et graphique
                            </span>
                          </div>
                        </div>
                        {/* SO 1-3 */}
                        <div>
                          <h3 className="font-display text-sm font-bold text-ink mb-3">SO 1-3 - Trends in carbon stocks above and below ground</h3>
                          <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                              <BarChart3 size={20} className="text-wheat" />
                            </div>
                            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                              Ajouter stat et graphique
                            </span>
                          </div>
                        </div>
                        {/* SO 1-4 */}
                        <div>
                          <h3 className="font-display text-sm font-bold text-ink mb-3">SO 1-4 - Proportion of land that is degraded over total land area (Sustainable Development Goal indicator 15.3.1)</h3>
                          <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                              <BarChart3 size={20} className="text-wheat" />
                            </div>
                            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                              Ajouter stat et graphique
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </RevealBlock>

                  {/* SO2 */}
                  <RevealBlock delay="reveal-d2">
                    <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
                      <div className="bg-ink text-white p-6 md:p-8">
                        <div className="flex items-start gap-4">
                          <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[3rem] flex-shrink-0 pt-0.5">SO2</span>
                          <h2 className="font-display text-base font-bold text-white leading-[1.5]">
                            To improve the living conditions of affected populations
                          </h2>
                        </div>
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                            <BarChart3 size={20} className="text-wheat" />
                          </div>
                          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                            Ajouter stat et graphique
                          </span>
                        </div>
                      </div>
                    </div>
                  </RevealBlock>

                  {/* SO3 */}
                  <RevealBlock delay="reveal-d3">
                    <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
                      <div className="bg-ink text-white p-6 md:p-8">
                        <div className="flex items-start gap-4">
                          <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[3rem] flex-shrink-0 pt-0.5">SO3</span>
                          <h2 className="font-display text-base font-bold text-white leading-[1.5]">
                            To mitigate, adapt to, and manage the effects of drought to enhance the resilience of vulnerable populations and ecosystems.
                          </h2>
                        </div>
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                            <BarChart3 size={20} className="text-wheat" />
                          </div>
                          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                            Ajouter stat et graphique
                          </span>
                        </div>
                      </div>
                    </div>
                  </RevealBlock>

                  {/* SO4 */}
                  <RevealBlock delay="reveal-d4">
                    <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
                      <div className="bg-ink text-white p-6 md:p-8">
                        <div className="flex items-start gap-4">
                          <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[3rem] flex-shrink-0 pt-0.5">SO4</span>
                          <h2 className="font-display text-base font-bold text-white leading-[1.5]">
                            To generate global environmental benefits through effective implementation of the UNCCD.
                          </h2>
                        </div>
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                            <BarChart3 size={20} className="text-wheat" />
                          </div>
                          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                            Ajouter stat et graphique
                          </span>
                        </div>
                      </div>
                    </div>
                  </RevealBlock>

                  {/* SO5 */}
                  <RevealBlock delay="reveal-d4">
                    <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
                      <div className="bg-ink text-white p-6 md:p-8">
                        <div className="flex items-start gap-4">
                          <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[3rem] flex-shrink-0 pt-0.5">SO5</span>
                          <h2 className="font-display text-base font-bold text-white leading-[1.5]">
                            To mobilize substantial and additional financial and non-financial resources to support the implementation of the Convention by building effective partnerships at global and national levels.
                          </h2>
                        </div>
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="h-48 bg-ink/5 border border-wheat/50 rounded-xl flex items-center justify-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center">
                            <BarChart3 size={20} className="text-wheat" />
                          </div>
                          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                            Ajouter stat et graphique
                          </span>
                        </div>
                      </div>
                    </div>
                  </RevealBlock>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}