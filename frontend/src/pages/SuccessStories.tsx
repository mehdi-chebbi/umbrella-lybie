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
          <div className="bg-ink text-white py-28 md:py-36 px-10 md:px-12 lg:px-16 flex flex-col items-center justify-center relative overflow-hidden text-center">
              <div className="absolute -top-1/3 -left-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />
              <div className="absolute -bottom-1/3 -right-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

              <RevealBlock delay="reveal-d1">
                <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-white mb-8 max-w-[72ch]">
                  Key actions and measures for achieving <span className="font-serif font-normal italic text-sand">Sustainable Land Management</span>
                </h1>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-white/60 leading-[1.8] max-w-[72ch]">
                  Libya has made important progress in strengthening its capacity to combat desertification and land degradation through improved environmental governance, sustainable land management, ecosystem restoration, and the adoption of modern geospatial monitoring systems. Recent initiatives have focused on building national capacities, restoring fragile ecosystems, enhancing drought resilience, and improving the availability of environmental data to support evidence-based decision-making.
                </p>
              </RevealBlock>



              <div className="mt-10 mx-auto w-fit">
                <img
                  src="/5_Success stories/Image 1.png"
                  alt="Success stories overview"
                  className="max-h-[36rem] w-auto object-contain rounded-2xl"
                />
              </div>
          </div>
        </section>

        {/* ═══════ KEY ACHIEVEMENTS — Dark Section ═══════ */}
        <section className="relative bg-ink text-white py-20 md:py-28 overflow-hidden">
          <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

          <div className="relative max-w-[1200px] mx-auto px-6 lg:px-14">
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