import { motion } from 'framer-motion';
import { socialLinks } from '../data/mockData';

const Footer = () => {
  const footerSections = [
    {
      title: 'Plateforme',
      links: [
        { label: 'Fonctionnalités', href: '#fonctionnalites' },
        { label: 'Établissements', href: '#etablissements' },
        { label: 'Événements', href: '#evenements' },
        { label: 'Tarifs', href: '#fidelite' },
      ],
    },
    {
      title: 'Professionnels',
      links: [
        { label: 'Espace Pro', href: '#application' },
        { label: 'Inscription', href: '#application' },
        { label: 'Dashboard', href: '#application' },
        { label: 'Support', href: '#application' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { label: 'Mentions légales', href: '/mentions-legales' },
        { label: 'CGU', href: '/cgu' },
        { label: 'Confidentialité', href: '/confidentialite' },
        { label: 'Cookies', href: '/cookies' },
      ],
    },
  ];

  return (
    <footer className="relative bg-[#06060c] border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-600/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-white font-bold text-xl">Nocturne</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-6">
              La plateforme de mise en relation dédiée aux loisirs et à la vie nocturne.
              Connectez-vous aux meilleures expériences de votre ville.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500/30 hover:bg-purple-500/10 transition-colors"
                  aria-label={social.name}
                >
                  <span className="text-xs font-bold">{social.name.charAt(0)}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-purple-400 transition-colors inline-block hover:translate-x-1 transform duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © 2026 Nocturne. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <a href="/confidentialite" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              Politique de confidentialité
            </a>
            <a href="/cgu" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              Conditions d&apos;utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
