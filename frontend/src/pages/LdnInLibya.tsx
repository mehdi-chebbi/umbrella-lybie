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

const frameworks = [
  {
    title: 'United Nations Convention to Combat Desertification (UNCCD) and UNCCD Strategic Framework (2018-2030)',
    text: 'Provides the overarching framework for Libya\'s efforts to combat desertification, reduce land degradation, strengthen drought resilience, and achieve LDN in accordance with SDG Target 15.3.',
  },
  {
    title: 'Land Degradation Neutrality (LDN) Framework and SDG Indicator 15.3.1',
    text: 'Supports national monitoring of land degradation through the three UNCCD sub-indicators (land cover, land productivity, and soil organic carbon), providing the scientific basis for assessing degradation trends and guiding restoration priorities.',
  },
  {
    title: 'National Reporting through PRAIS 4 (Performance Review and Assessment of Implementation System)',
    text: 'Enables Libya to report progress towards the UNCCD Strategic Objectives, monitor LDN indicators, assess drought impacts, and strengthen evidence-based environmental planning and decision-making.',
  },
  {
    title: 'GEF-UNEP Umbrella Project for the 2026 UNCCD Reporting Cycle',
    text: 'Strengthens national institutional and technical capacities for UNCCD implementation through improved environmental data management, geospatial analysis, stakeholder coordination, and preparation of Libya\'s National Report using the PRAIS 4 platform.',
  },
  {
    title: 'National Biodiversity Strategy and Action Plan (NBSAP)',
    text: 'Promotes ecosystem restoration, conservation of dryland and oasis ecosystems, sustainable management of natural habitats, and biodiversity conservation, contributing directly to Land Degradation Neutrality objectives.',
  },
  {
    title: 'National Climate Change Policy and Nationally Determined Contribution (NDC)',
    text: 'Supports climate adaptation and mitigation through sustainable land management, ecosystem restoration, improved water resource management, and nature-based solutions that reinforce LDN objectives.',
  },
];

export default function LdnInLibya() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Navbar variant="solid" />

      <main className="flex-1">
        {/* ═══════ WHAT IS LDN — Split Dark/Light ═══════ */}
        <section className="relative overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Dark side */}
            <div className="bg-ink text-white p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute -top-1/3 -right-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

              <RevealBlock>
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-6">
                  Understanding LDN
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-white mb-8">
                  What is Land Degradation <span className="font-serif font-normal italic text-sand">Neutrality?</span>
                </h1>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-white/60 leading-[1.8] max-w-[44ch]">
                  Land Degradation Neutrality (LDN) is a global objective established under the framework of the UNCCD. It aims to maintain or enhance the quantity and quality of land resources necessary to support ecosystem functions and services, while ensuring the well-being of present and future generations.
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
                      ldn-monitor — indicators
                    </span>
                  </div>
                  <div className="p-5 font-mono text-[0.6875rem] leading-[2.2] text-white/40">
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">indicator-1</span>
                      <span className="text-white/35">land-cover</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">indicator-2</span>
                      <span className="text-white/35">land-productivity</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">indicator-3</span>
                      <span className="text-white/35">soil-organic-carbon</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sand">▸</span>
                      <span className="text-white/60">target</span>
                      <span className="text-earth">SDG 15.3.1</span>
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

        {/* ═══════ KEY FRAMEWORKS ═══════ */}
        <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
            <RevealBlock>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[2px] bg-sand" />
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                  Frameworks
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-8 max-w-[56ch]">
                Key frameworks supporting Land Degradation Neutrality (LDN) in <span className="font-serif font-normal italic text-earth">Libya</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-steel leading-[1.8] mb-4 max-w-[72ch]">
                Libya has not yet implemented a large-scale national LDN Target Setting Programme or restoration programme. However, the country has made significant progress in strengthening the foundations for Sustainable Land Management (SLM) and Land Degradation Neutrality (LDN). LDN is supported through a combination of national policies, sectoral strategies, and international frameworks that collectively contribute to sustainable land management, desertification control, drought resilience, and environmental monitoring.
              </p>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-steel leading-[1.8] mb-12 max-w-[72ch]">
                The key national, regional, and international frameworks that support LDN in Libya are:
              </p>
            </RevealBlock>

            {/* Framework cards */}
            <div className="flex flex-col gap-4">
              {frameworks.map((fw, i) => (
                <RevealBlock key={i} delay={`reveal-d${(i % 4) + 1}`}>
                  <div className="bg-canvas border border-wheat/50 rounded-xl p-6 md:p-8 transition-transform duration-300 hover:translate-x-1.5 hover:border-sand-light">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[2.5rem] pt-0.5">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-ink mb-3 leading-[1.4]">{fw.title}</h3>
                        <p className="text-sm text-steel leading-[1.75]">{fw.text}</p>
                      </div>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>

            {/* Closing statement */}
            <RevealBlock delay="reveal-d4">
              <p className="mt-12 text-base text-steel leading-[1.8] max-w-[72ch] border-l-2 border-sand/30 pl-4">
                These frameworks collectively support Libya's efforts to achieve Land Degradation Neutrality by 2030 while strengthening biodiversity conservation, climate resilience, and sustainable land management.
              </p>
            </RevealBlock>
          </div>
        </section>

        {/* ═══════ BOX 3: LDN TARGETS ═══════ */}
        <section className="relative bg-canvas py-20 md:py-28 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
            <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
              <div className="p-8 md:p-12 lg:p-16">
                <RevealBlock>
                  <div className="flex items-center gap-3 mb-8">
                    <span className="w-8 h-[2px] bg-sand" />
                    <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                      Box 3
                    </p>
                  </div>
                </RevealBlock>

                <RevealBlock delay="reveal-d1">
                  <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-8">
                    Overview of LDN targets in <span className="font-serif font-normal italic text-earth">Libya</span>
                  </h2>
                </RevealBlock>

                <RevealBlock delay="reveal-d2">
                  <p className="text-base text-steel leading-[1.8] mb-6 max-w-[72ch]">
                    Libya has endorsed the global objective of achieving Land Degradation Neutrality (LDN) under Sustainable Development Goal (SDG) 15.3 and the United Nations Convention to Combat Desertification (UNCCD). National efforts focus on strengthening land degradation monitoring, promoting sustainable land management, combating desertification, and improving drought resilience through enhanced institutional coordination and environmental governance.
                  </p>
                </RevealBlock>

                <RevealBlock delay="reveal-d3">
                  <p className="text-base text-steel leading-[1.8] mb-8 max-w-[72ch]">
                    Libya's voluntary target-setting process, supported by organizations like the Sahara and Sahel Observatory (OSS), is anchored around several key objectives:
                  </p>
                </RevealBlock>

                <RevealBlock delay="reveal-d4">
                  <ul className="flex flex-col gap-4 mb-10">
                    {[
                      { label: 'Combating Desertification', text: 'Halting the expansion of the Sahara into fertile northern agricultural regions and coastal zones.' },
                      { label: 'Sustainable Land Management (SLM)', text: 'Scaling up practices in rangelands and agricultural areas to prevent overgrazing and soil erosion.' },
                      { label: 'Reforestation & Ecosystem Restoration', text: 'Rehabilitating previously degraded forests and expanding vegetation cover.' },
                      { label: 'Integrated Water Management', text: 'Mitigating the excessive withdrawal of groundwater and promoting rainwater percolation to restore aquifer levels.' },
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4 group">
                        <span className="mt-2.5 w-[6px] h-[6px] rounded-full bg-sand flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                        <div>
                          <span className="font-display text-sm font-bold text-ink">{item.label}: </span>
                          <span className="text-sm text-steel leading-[1.7]">{item.text}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </RevealBlock>
              </div>

              {/* Image placeholder inside box */}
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

        {/* ═══════ BOX 4: KEY LDN MEASURES ═══════ */}
        <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
            <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
              <div className="p-8 md:p-12 lg:p-16">
                <RevealBlock>
                  <div className="flex items-center gap-3 mb-8">
                    <span className="w-8 h-[2px] bg-sand" />
                    <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                      Box 4
                    </p>
                  </div>
                </RevealBlock>

                <RevealBlock delay="reveal-d1">
                  <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-8">
                    Key LDN measures in <span className="font-serif font-normal italic text-earth">Libya</span>
                  </h2>
                </RevealBlock>

                <RevealBlock delay="reveal-d2">
                  <p className="text-base text-steel leading-[1.8] mb-12 max-w-[72ch]">
                    To achieve Land Degradation Neutrality (LDN), Libya is implementing a combination of policy, technical, and field-based measures aimed at preventing further land degradation, restoring degraded ecosystems, and strengthening the resilience of dryland landscapes. These measures are aligned with the UNCCD Strategic Framework 2018-2030, the Sustainable Development Goals (SDG 15.3), and recent national and international initiatives.
                  </p>
                </RevealBlock>

                {/* Measures list */}
                <div className="flex flex-col gap-6">
                  {[
                    {
                      title: 'Sustainable Land Management (SLM)',
                      text: 'Promoting sustainable agricultural and land management practices to reduce soil degradation, improve soil fertility, optimize water use, and enhance the long-term productivity of croplands, rangelands, and oasis ecosystems.',
                    },
                    {
                      title: 'Restoration of Degraded Lands and Oasis Ecosystems',
                      text: 'Restoring degraded drylands, wetlands, and oasis ecosystems through vegetation rehabilitation, planting native species, ecosystem restoration, and nature-based solutions to improve biodiversity and ecosystem services. Recent GEF-supported initiatives in the Ubari Lakes Basin place particular emphasis on restoring oasis ecosystems.',
                    },
                    {
                      title: 'Integrated Land and Water Resources Management (ILWRM)',
                      text: 'Improving the sustainable management of land and scarce water resources through integrated planning, groundwater conservation, efficient irrigation, and watershed management to reduce pressure on fragile ecosystems.',
                    },
                    {
                      title: 'Combating Desertification and Sand Encroachment',
                      text: 'Implementing measures to stabilize sand dunes, establish windbreaks, protect agricultural lands and settlements from sand encroachment, and reduce wind erosion in vulnerable arid regions.',
                    },
                    {
                      title: 'Sustainable Rangeland Management',
                      text: 'Promoting controlled grazing, rehabilitating degraded rangelands, restoring native vegetation, and improving pasture management to reduce overgrazing and enhance ecosystem resilience.',
                    },
                    {
                      title: 'Drought Monitoring and Early Warning Systems',
                      text: 'Strengthening drought monitoring through Earth observation, climate information systems, and early warning mechanisms to support preparedness, risk reduction, and climate adaptation.',
                    },
                    {
                      title: 'Earth Observation and Geospatial Monitoring',
                      text: 'Expanding the use of satellite remote sensing, GIS, and the UNCCD SDG 15.3.1 methodology to monitor changes in land cover, land productivity, and soil organic carbon, providing evidence for land restoration planning and national reporting.',
                    },
                    {
                      title: 'Community Participation and Nature-Based Solutions',
                      text: 'Encouraging the participation of local communities in ecosystem restoration, sustainable agriculture, oasis rehabilitation, and climate-resilient livelihood activities while promoting nature-based solutions adapted to arid environments.',
                    },
                    {
                      title: 'Strengthening Environmental Governance',
                      text: 'Improving coordination among the Ministry of Environment, sectoral ministries, research institutions, and development partners to integrate Land Degradation Neutrality into national environmental, agricultural, water, and climate policies.',
                    },
                  ].map((item, i) => (
                    <RevealBlock key={i} delay={`reveal-d${(i % 4) + 1}`}>
                      <div className="flex items-start gap-4 p-5 bg-surface border border-wheat/50 rounded-lg transition-transform duration-300 hover:translate-x-1.5 hover:border-sand-light">
                        <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[2.5rem] pt-0.5">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-bold text-ink mb-2 leading-[1.4]">{item.title}</h3>
                          <p className="text-sm text-steel leading-[1.75]">{item.text}</p>
                        </div>
                      </div>
                    </RevealBlock>
                  ))}
                </div>
              </div>

              {/* Image placeholder inside box */}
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

        {/* ═══════ HOTSPOTS INTRO — Split Dark/Light ═══════ */}
        <section className="relative overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Dark side */}
            <div className="bg-ink text-white p-10 md:p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute -top-1/3 -right-[20%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

              <RevealBlock>
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand mb-6">
                  Spatial Analysis
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-white mb-8">
                  Land Degradation <span className="font-serif font-normal italic text-sand">Hotspots</span> in Libya
                </h2>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-white/60 leading-[1.8] max-w-[44ch]">
                  Land degradation in Libya is concentrated in areas where natural resource pressures, water scarcity, desertification, and human activities converge. Although approximately 90-95% of Libya is classified as arid or hyper-arid, degradation is particularly severe in the country's productive coastal belt, oasis systems, rangelands, and mountainous regions.
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d3">
                <p className="text-base text-white/60 leading-[1.8] max-w-[44ch] mt-6">
                  These hotspots are characterized by declining vegetation cover, soil erosion, salinization, groundwater depletion, and increasing vulnerability to drought and climate change.
                </p>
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

        {/* ═══════ BOX: PRIORITY HOTSPOTS TABLE ═══════ */}
        <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-14">
            <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
              <div className="p-8 md:p-12 lg:p-16">
                <RevealBlock>
                  <div className="flex items-center gap-3 mb-8">
                    <span className="w-8 h-[2px] bg-sand" />
                    <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                      Box 4
                    </p>
                  </div>
                </RevealBlock>

                <RevealBlock delay="reveal-d1">
                  <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-12">
                    Priority Hotspots for LDN Interventions in <span className="font-serif font-normal italic text-earth">Libya</span>
                  </h2>
                </RevealBlock>

                {/* Table */}
                <RevealBlock delay="reveal-d2">
                  <div className="overflow-x-auto rounded-xl border border-wheat/50">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-ink text-white">
                          <th className="text-left font-display font-bold px-5 py-4 text-base">Hotspot</th>
                          <th className="text-left font-display font-bold px-5 py-4 text-base">Main degradation issues</th>
                          <th className="text-left font-display font-bold px-5 py-4 text-base">Priority interventions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            hotspot: 'Jabal Al Akhdar (Green Mountain)',
                            issues: 'Soil erosion, deforestation, and biodiversity loss',
                            interventions: 'Forest restoration, watershed management',
                          },
                          {
                            hotspot: 'Jabal Nafusa Highlands',
                            issues: 'Water erosion, overgrazing, and water scarcity',
                            interventions: 'Terracing, sustainable agriculture, and rainwater harvesting',
                          },
                          {
                            hotspot: 'Coastal Agricultural Belt (Tripoli-Misrata-Benghazi)',
                            issues: 'Salinization, groundwater depletion, and urban expansion',
                            interventions: 'Sustainable irrigation, aquifer protection',
                          },
                          {
                            hotspot: 'Oasis Systems (Kufra, Sebha, Murzuq, Ghadames, Ubari)',
                            issues: 'Salinization, groundwater depletion, sand encroachment',
                            interventions: 'Oasis restoration, efficient irrigation, and dune stabilization',
                          },
                          {
                            hotspot: 'Southern Desert and Rangelands (Fezzan Region)',
                            issues: 'Desertification, wind erosion, and overgrazing',
                            interventions: 'Rangeland restoration, grazing management',
                          },
                          {
                            hotspot: 'Ubari Lakes Basin',
                            issues: 'Wetland degradation, salinity, and declining groundwater',
                            interventions: 'Integrated land and water management, ecosystem restoration',
                          },
                        ].map((row, i) => (
                          <tr key={i} className={`border-t border-wheat/30 transition-colors duration-200 hover:bg-surface ${i % 2 === 0 ? 'bg-canvas' : 'bg-surface/40'}`}>
                            <td className="px-5 py-4 font-display font-bold text-ink text-sm leading-[1.5] min-w-[180px]">{row.hotspot}</td>
                            <td className="px-5 py-4 text-steel text-sm leading-[1.5] min-w-[200px]">{row.issues}</td>
                            <td className="px-5 py-4 text-steel text-sm leading-[1.5] min-w-[200px]">{row.interventions}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </RevealBlock>
              </div>

              {/* Image placeholder inside box */}
              <RevealBlock delay="reveal-d3">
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

              {/* Caption */}
              <RevealBlock delay="reveal-d4">
                <p className="px-8 md:px-12 lg:px-16 py-6 bg-surface/50 text-xs text-steel/70 leading-[1.7]">
                  This map provides an indicative overview of Libya's major land degradation hotspots. The hotspot boundaries are approximate and are intended solely to illustrate the general geographic distribution of areas affected by land degradation.
                </p>
              </RevealBlock>
            </div>
          </div>
        </section>

        {/* ═══════ ACHIEVEMENTS — Dark Section ═══════ */}
        <section className="relative bg-ink text-white py-20 md:py-28 overflow-hidden">
          <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] rounded-full bg-radial from-sand/[0.06] to-transparent pointer-events-none" />

          <div className="relative max-w-[1200px] mx-auto px-6 lg:px-14">
            <RevealBlock>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[2px] bg-sand" />
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                  Progress
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] mb-8 max-w-[56ch]">
                Achievements and accomplishments in the fight against land <span className="font-serif font-normal italic text-sand">degradation</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-white/60 leading-[1.8] mb-12 max-w-[72ch]">
                Despite significant environmental and institutional challenges, Libya has made important progress in strengthening land degradation monitoring, improving environmental governance, and promoting sustainable land management in line with the objectives of the United Nations Convention to Combat Desertification (UNCCD) and Sustainable Development Goal (SDG) 15.3.
              </p>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-white/60 leading-[1.8] mb-12 max-w-[72ch]">
                Key achievements include:
              </p>
            </RevealBlock>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Strengthened national commitment to the UNCCD',
                  text: 'Libya has reinforced its engagement under the UNCCD by improving national coordination mechanisms and aligning its efforts with the UNCCD Strategic Framework 2018-2030, placing Land Degradation Neutrality (LDN) at the center of national environmental priorities.',
                },
                {
                  title: 'Improved national monitoring of land degradation',
                  text: 'The country has established a more systematic approach for monitoring land degradation through the SDG Indicator 15.3.1, using internationally recognized indicators on land cover, land productivity, and soil organic carbon to support evidence-based environmental planning and reporting.',
                },
                {
                  title: 'Enhanced national reporting through PRAIS',
                  text: 'Libya has strengthened its capacity to prepare and submit national reports through the PRAIS platform, improving the quality, consistency, and availability of environmental information related to desertification, land degradation, drought, and Land Degradation Neutrality.',
                },
                {
                  title: 'Strengthened institutional capacities',
                  text: 'Through partnerships with UNEP, UNDP, the Global Environment Facility (GEF), the UNCCD Secretariat, and the OSS, Libya has enhanced institutional capacities for environmental monitoring, data management, and implementation of sustainable land management initiatives.',
                },
                {
                  title: 'Launch of the Integrated Land and Water Management Initiative in the Ubari Lakes Basin',
                  text: 'A major milestone has been the approval of the GEF-funded Integrated Land and Water Management (ILWM) project for the Ubari Lakes Basin.',
                },
                {
                  title: 'Promotion of ecosystem restoration and oasis conservation',
                  text: 'Recent initiatives have increased attention to the restoration of fragile oasis ecosystems, protection of biodiversity, rehabilitation of degraded lands, and conservation of scarce water resources, particularly in southern Libya.',
                },
                {
                  title: 'Improved environmental governance',
                  text: 'Libya has taken steps to strengthen cooperation among national institutions responsible for environment, agriculture, water resources, biodiversity, and climate change, fostering a more integrated approach to combating land degradation and drought.',
                },
                {
                  title: 'Increased international cooperation',
                  text: 'Libya has expanded its collaboration with international partners, benefiting from technical assistance, capacity building, technology transfer, and financial support for sustainable land management and environmental restoration.',
                },
              ].map((item, i) => (
                <RevealBlock key={i} delay={`reveal-d${(i % 4) + 1}`}>
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 md:p-8 transition-transform duration-300 hover:translate-x-1.5 hover:border-sand/30 h-full">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xl font-semibold text-sand tracking-[-0.03em] min-w-[2.5rem] pt-0.5 flex-shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-white mb-3 leading-[1.4]">{item.title}</h3>
                        <p className="text-sm text-white/50 leading-[1.75]">{item.text}</p>
                      </div>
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