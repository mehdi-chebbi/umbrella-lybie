import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Globe, Map, Layers, BarChart3, Download, Eye, Clock, GitCompareArrows, LineChart } from 'lucide-react';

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

const steps = [
  { num: '01', text: 'Select an indicator or dataset' },
  { num: '02', text: 'Choose an area of interest (regions, governorates, districts, etc.)' },
  { num: '03', text: 'Adjust the time period' },
  { num: '04', text: 'Visualize results on the interactive map' },
  { num: '05', text: 'Compare thematic layers' },
  { num: '06', text: 'Generate statistics' },
  { num: '07', text: 'Download data or integrate it into your own analysis' },
];

const features = [
  { icon: Map, title: 'Interactive land degradation maps', text: 'Highlighting SDG Indicator 15.3.1' },
  { icon: Download, title: 'Downloadable geospatial datasets', text: 'At national and regional levels in GIS-compatible formats' },
  { icon: Layers, title: 'Environmental data resources', text: 'Vegetation, land, and climate indicators designed to support ecosystem monitoring' },
  { icon: BarChart3, title: 'Spatial and temporal analysis tools', text: 'Operating at multiple scales, from local to national levels' },
];

export default function Apercu() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Navbar variant="solid" />

      <main className="flex-1">
        {/* ═══════ HERO — Split Dark/Light ═══════ */}
        <section className="relative overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Dark side */}
            <div className="bg-ink text-white p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute -top-1/3 -right-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

              <RevealBlock>
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-6">
                  Geoportal
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold tracking-[-0.04em] leading-[1] text-white mb-8">
                  Explore <span className="font-serif font-normal italic text-sand">Maps.</span>
                  <br />
                  Visualize <span className="font-serif font-normal italic text-sand">Data.</span>
                  <br />
                  Discover <span className="font-serif font-normal italic text-sand">Insights.</span>
                </h1>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-white/60 leading-[1.8] max-w-[44ch]">
                  The Geoportal provides access to interactive maps related to land degradation in Libya. Through an intuitive interface, it offers access to geospatial datasets, spatial indicators, and statistical resources aligned with the strategic objectives of the United Nations Convention to Combat Desertification (UNCCD).
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d3">
                <p className="text-base text-white/60 leading-[1.8] max-w-[44ch] mt-6">
                  As a geospatial component of the platform, the Geoportal contributes to a better understanding of land degradation dynamics while supporting analysis, planning, and informed decision-making.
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
                      geoportal — status
                    </span>
                  </div>
                  <div className="p-5 font-mono text-[0.6875rem] leading-[2.2] text-white/40">
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">layers</span>
                      <span className="text-white/35">22-regions</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">indicator</span>
                      <span className="text-white/35">SDG 15.3.1</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">datasets</span>
                      <span className="text-earth">available</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">&gt;</span>
                      <span className="inline-block w-[6px] h-[12px] bg-sand animate-cursor-blink align-middle ml-0.5" />
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </div>

            {/* Light side — Image placeholder */}
            <div className="bg-canvas flex items-center justify-center p-10 md:p-12 lg:p-16">
              <RevealBlock delay="reveal-d2">
                <div className="w-full h-80 md:h-[28rem] bg-ink/5 border border-wheat/50 rounded-2xl flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-wheat/60 flex items-center justify-center">
                    <Globe size={18} className="text-wheat" />
                  </div>
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-wheat">
                    Image placeholder
                  </span>
                </div>
              </RevealBlock>
            </div>
          </div>
        </section>

        {/* ═══════ KEY FEATURES ═══════ */}
        <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
            <RevealBlock>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[2px] bg-sand" />
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                  Capabilities
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-12 max-w-[56ch]">
                Key features and capabilities of the <span className="font-serif font-normal italic text-earth">Geoportal</span>
              </h2>
            </RevealBlock>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <RevealBlock key={i} delay={`reveal-d${(i % 4) + 1}`}>
                  <div className="bg-canvas border border-wheat/50 rounded-xl p-6 md:p-8 transition-transform duration-300 hover:translate-x-1.5 hover:border-sand-light h-full">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-sand/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <feature.icon size={20} className="text-sand" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-ink mb-2 leading-[1.4]">{feature.title}</h3>
                        <p className="text-sm text-steel leading-[1.75]">{feature.text}</p>
                      </div>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════ HOW TO USE — Dark Section ═══════ */}
        <section className="relative bg-ink text-white py-20 md:py-28 overflow-hidden">
          <div className="absolute top-[30%] left-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

          <div className="relative max-w-[1200px] mx-auto px-6 lg:px-14">
            <RevealBlock>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[2px] bg-sand" />
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                  How it works
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] mb-4 max-w-[56ch]">
                What you can do with the <span className="font-serif font-normal italic text-sand">Geoportal</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-white/60 leading-[1.8] mb-12 max-w-[72ch]">
                Get started in just a few steps:
              </p>
            </RevealBlock>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
              {steps.map((step, i) => (
                <RevealBlock key={i} delay={`reveal-d${(i % 4) + 1}`}>
                  <div className="flex items-start gap-4 py-4 group">
                    <span className="font-mono text-2xl font-semibold text-sand tracking-[-0.03em] min-w-[2.5rem] pt-0.5 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      {step.num}
                    </span>
                    <p className="text-sm text-white/60 leading-[1.7] pt-1">{step.text}</p>
                  </div>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock delay="reveal-d4">
              <p className="mt-12 text-base text-white/50 leading-[1.8] max-w-[72ch] border-l-2 border-sand/30 pl-4">
                By combining interactive mapping, geospatial analysis, and environmental data exploration, the Geoportal enables users to monitor land degradation trends, assess environmental conditions, and support evidence-based decision-making for sustainable land management and Land Degradation Neutrality (LDN).
              </p>
            </RevealBlock>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}