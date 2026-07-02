import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import api from '@/services/api';
import { Globe, Download, FileText, FolderOpen } from 'lucide-react';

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

interface Category {
  id: string;
  letter: string;
  name: string;
}

interface FileItem {
  name: string;
  size: number;
  ext: string;
  lastModified: string;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getExtColor(ext: string): string {
  const colors: Record<string, string> = {
    pdf: 'bg-red-500/10 text-red-500',
    doc: 'bg-blue-500/10 text-blue-500',
    docx: 'bg-blue-500/10 text-blue-500',
    xls: 'bg-green-500/10 text-green-500',
    xlsx: 'bg-green-500/10 text-green-500',
    ppt: 'bg-orange-500/10 text-orange-500',
    pptx: 'bg-orange-500/10 text-orange-500',
    zip: 'bg-yellow-500/10 text-yellow-600',
    txt: 'bg-steel/10 text-steel',
    png: 'bg-purple-500/10 text-purple-500',
    jpg: 'bg-purple-500/10 text-purple-500',
    jpeg: 'bg-purple-500/10 text-purple-500',
    tif: 'bg-earth/10 text-earth',
    tiff: 'bg-earth/10 text-earth',
    geojson: 'bg-earth/10 text-earth',
  };
  return colors[ext] || 'bg-wheat/10 text-wheat';
}

export default function Resources() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch categories on mount
  useEffect(() => {
    api.get('/resources/categories').then((res) => {
      const cats: Category[] = res.data.categories;
      setCategories(cats);
      if (cats.length > 0) {
        setActiveCategory(cats[0].id);
      }
    }).catch(() => {
      // Fallback categories if backend isn't running
      const fallback: Category[] = [
        { id: 'A-Project-Reference-Documents', letter: 'A', name: 'Project Reference Documents' },
        { id: 'B-National-Strategies-and-Action-Plans', letter: 'B', name: 'National Strategies and Action Plans' },
        { id: 'C-Multimedia-Resources-and-Presentations', letter: 'C', name: 'Multimedia Resources & Presentations' },
        { id: 'D-Maps-and-Geospatial-Resources', letter: 'D', name: 'Maps and Geospatial Resources' },
      ];
      setCategories(fallback);
      setActiveCategory(fallback[0].id);
    });
  }, []);

  // Fetch files when active category changes
  useEffect(() => {
    if (!activeCategory) return;
    setLoading(true);
    api.get(`/resources/files/${activeCategory}`)
      .then((res) => setFiles(res.data.files || []))
      .catch(() => setFiles([]))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const activeLabel = categories.find((c) => c.id === activeCategory)?.name || '';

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
                  Resources
                </p>
              </RevealBlock>

              <RevealBlock delay="reveal-d1">
                <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.15] text-white mb-8">
                  Reports, Studies, and Strategies on Land Degradation <span className="font-serif font-normal italic text-sand">Neutrality (LDN)</span> in Libya
                </h1>
              </RevealBlock>

              <RevealBlock delay="reveal-d2">
                <p className="text-base text-white/60 leading-[1.8] max-w-[44ch]">
                  Access reports, studies, strategic documents, and knowledge resources related to Land Degradation Neutrality (LDN) in Libya. Download documents to deepen your understanding of land degradation, sustainable land management, ecosystem restoration, and national efforts to achieve LDN.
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

        {/* ═══════ DOCUMENTATION REPOSITORY — One Big Card ═══════ */}
        <section className="relative bg-surface py-20 md:py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <RevealBlock>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[2px] bg-sand" />
                <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-sand">
                  Repository
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay="reveal-d1">
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-[1.2] text-ink mb-4">
                Documentation <span className="font-serif font-normal italic text-earth">repository</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay="reveal-d2">
              <p className="text-base text-steel leading-[1.8] mb-10 max-w-[72ch]">
                This repository serves as a knowledge hub for policymakers, practitioners, researchers, and stakeholders involved in land degradation monitoring, environmental management, and sustainable development in Libya.
              </p>
            </RevealBlock>

            {/* Big Card */}
            <RevealBlock delay="reveal-d2">
              <div className="bg-canvas border border-wheat/50 rounded-2xl overflow-hidden">
                {/* Tab Bar */}
                <div className="p-4 md:p-5 bg-surface/50 border-b border-wheat/50">
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`font-mono text-[0.6875rem] font-medium tracking-[0.04em] px-4 py-2.5 rounded-lg transition-all duration-300 border ${
                          activeCategory === cat.id
                            ? 'bg-ink text-white border-ink'
                            : 'bg-transparent text-steel border-wheat/50 hover:border-wheat hover:text-ink'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* File List */}
                <div className="p-6 md:p-8 min-h-[200px]">
                  {loading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="w-6 h-6 border-2 border-wheat/30 border-t-sand rounded-full animate-spin" />
                    </div>
                  ) : files.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="w-14 h-14 rounded-full bg-ink/5 flex items-center justify-center mb-4">
                        <FolderOpen size={24} className="text-wheat" />
                      </div>
                      <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-wheat">
                        No documents uploaded yet.
                      </p>
                    </div>
                  ) : (
                    <div className="max-h-[420px] overflow-y-auto resources-scroll">
                      <div className="flex flex-col">
                      {files.map((file, i) => (
                        <div
                          key={file.name}
                          className={`flex items-center gap-4 p-4 rounded-lg transition-colors duration-200 hover:bg-surface group ${
                            i < files.length - 1 ? 'border-b border-wheat/30' : ''
                          }`}
                        >
                          {/* File icon */}
                          <div className="w-10 h-10 rounded-lg bg-ink/5 flex items-center justify-center flex-shrink-0">
                            <FileText size={18} className="text-steel" />
                          </div>

                          {/* Filename + meta */}
                          <div className="flex-1 min-w-0">
                            <p className="font-display text-sm font-bold text-ink truncate leading-[1.4]">
                              {file.name}
                            </p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className={`font-mono text-[0.625rem] font-medium uppercase tracking-[0.08em] px-2 py-0.5 rounded ${getExtColor(file.ext)}`}>
                                {file.ext}
                              </span>
                              <span className="text-[0.6875rem] text-steel/60">
                                {formatSize(file.size)}
                              </span>
                              <span className="text-[0.6875rem] text-steel/40">
                                {formatDate(file.lastModified)}
                              </span>
                            </div>
                          </div>

                          {/* Download button */}
                          <a
                            href={`/api/resources/download/${activeCategory}/${encodeURIComponent(file.name)}`}
                            download
                            className="w-9 h-9 rounded-lg bg-sand/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-sand/20 flex-shrink-0"
                          >
                            <Download size={16} className="text-sand" />
                          </a>
                        </div>
                      ))}
                    </div>
                    </div>
                  )}
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}