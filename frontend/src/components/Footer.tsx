export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink text-white py-10">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-14">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="font-display font-bold text-[0.8125rem] tracking-[0.15em] uppercase">
            UMBRELLA<span className="text-sand">Libye</span>
          </div>
          <div className="flex gap-8">
            {[
              { id: 'challenge', label: 'Contexte' },
              { id: 'axes', label: 'Axes' },
              { id: 'projet', label: 'Projet' },
              { id: 'actualites', label: 'Actualités' },
              { id: 'contact', label: 'Contact' },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(`#${section.id}`)}
                className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-white/30 hover:text-sand transition-colors duration-300"
              >
                {section.label}
              </button>
            ))}
          </div>
          <div className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-white/15">
            2025 UMBRELLA Libye
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 text-center">
          <p className="text-[0.6875rem] text-white/25">
            Financé par le Fonds pour l'Environnement Mondial (FEM) — Mis en œuvre par le Programme des Nations Unies pour l'Environnement (PNUD)
          </p>
        </div>
      </div>
    </footer>
  );
}
