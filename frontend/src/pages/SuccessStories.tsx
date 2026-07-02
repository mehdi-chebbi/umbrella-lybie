import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Globe } from 'lucide-react';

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

const achievements = [
  'Strengthened national capacity for UNCCD implementation and reporting.',
  'Improved monitoring of SDG Indicator 15.3.1.',
  'Enhanced institutional coordination through the Umbrella Project.',
  'Restoration efforts initiated in the Ubari Lakes Basin.',
  'Increased application of Earth observation and GIS for environmental monitoring.',
  'Improved drought monitoring and climate resilience.',
  'Promotion of sustainable land and water management practices in vulnerable dryland ecosystems.',
];

export default function SuccessStories() {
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
                  Success Stories
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-white mb-8">
                  Key actions and measures for achieving <span className="font-serif font-normal italic text-sand">Sustainable Land Management</span>
                </h1>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-white/60 leading-[1.8] max-w-[44ch]">
                  Libya has made important progress in strengthening its capacity to combat desertification and land degradation through improved environmental governance, sustainable land management, ecosystem restoration, and the adoption of modern geospatial monitoring systems. Recent initiatives have focused on building national capacities, restoring fragile ecosystems, enhancing drought resilience, and improving the availability of environmental data to support evidence-based decision-making.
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
                      progress — achievements
                    </span>
                  </div>
                  <div className="p-5 font-mono text-[0.6875rem] leading-[2.2] text-white/40">
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">achievements</span>
                      <span className="text-earth">7 recorded</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">ubari-lakes</span>
                      <span className="text-white/35">restoration-active</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">sdg-15.3.1</span>
                      <span className="text-white/35">monitoring-improved</span>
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

        {/* ═══════ KEY ACHIEVEMENTS — Dark Section ═══════ */}
        <section className="relative bg-ink text-white py-20 md:py-28 overflow-hidden">
          <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

          <div className="relative max-w-[1200px] mx-auto px-6 lg:px-14">
            <RevealBlock>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[2px] bg-sand" />
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                  Key achievements
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] mb-12">
                Key <span className="font-serif font-normal italic text-sand">achievements:</span>
              </h2>
            </RevealBlock>

            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((item, i) => (
                <RevealBlock key={i} delay={`reveal-d${(i % 4) + 1}`}>
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 md:p-8 transition-transform duration-300 hover:translate-x-1.5 hover:border-sand/30 h-full">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[2.5rem] pt-0.5 flex-shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm text-white/60 leading-[1.75] pt-1">{item}</p>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}