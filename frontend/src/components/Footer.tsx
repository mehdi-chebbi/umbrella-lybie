export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-2">
            <p className="font-serif text-2xl mb-4">UMBRELLA Libye</p>
            <p className="text-sm font-light leading-relaxed text-white/40 max-w-sm">
              Programme de surveillance environnementale financé par le FEM et mis en œuvre par le PNUE.
              Protéger les écosystèmes uniques de la Libye — du Sahara à la Méditerranée.
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 mb-4">
              Navigation
            </p>
            <div className="space-y-2">
              {[
                { id: 'about', label: 'À Propos' },
                { id: 'actualites', label: 'Actualités' },
                { id: 'axes', label: 'Axes d\'Action' },
                { id: 'contact', label: 'Contact' },
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollTo(`#${section.id}`)}
                  className="block text-sm text-white/50 hover:text-white transition-colors"
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 mb-4">
              Contact
            </p>
            <div className="space-y-2">
              <p className="text-sm text-white/50">contact@umbrella-libye.org</p>
              <p className="text-sm text-white/50">Tripoli, Libye</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/30">
            &copy; 2024 UMBRELLA Libye. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {['Mentions légales', 'Confidentialité', 'Colophon'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[11px] text-white/30 hover:text-white/60 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
