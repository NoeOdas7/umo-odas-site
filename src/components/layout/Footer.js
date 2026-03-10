import Link from 'next/link'
import Image from 'next/image'
import { Mail, MapPin, ExternalLink } from 'lucide-react'

const footerLinks = {
  Programme: [
    { label: 'Présentation',  href: '/programme' },
    { label: 'Cohortes',      href: '/cohortes' },
    { label: 'Modules',       href: '/programme#modules' },
    { label: 'Webinaires',    href: '/webinaires' },
  ],
  Espace: [
    { label: 'Se connecter',  href: '/plateforme' },
    { label: 'Candidater',    href: '/candidature' },
    { label: 'Ressources',    href: '/ressources' },
    { label: 'FAQ',           href: '/faq' },
  ],
  ODAS: [
    { label: 'Notre équipe',  href: '/equipe' },
    { label: 'Contact',       href: '/contact' },
    { label: 'Centre ODAS',   href: 'https://centre-odas.org', external: true },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-odas-dark text-white">

      {/* ── Partie principale ── */}
      <div className="section-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* ── Colonne logo + description ── */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="mb-5">
              <Image
                src="/logo-odas.png"
                alt="Logo ODAS"
                width={140}
                height={60}
                className="h-12 w-auto object-contain brightness-0 invert opacity-90"
              />
              <div className="text-white/50 text-[10px] tracking-widest mt-1">UNIVERSITÉ MILITANTE</div>
            </div>

            {/* Description */}
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Programme de renforcement de capacités 100% en ligne.
              Ensemble pour l'avortement sécurisé en Afrique.
            </p>

            {/* Contact rapide */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <Mail className="w-4 h-4 text-odas-yellow flex-shrink-0" />
                <span>contact@centre-odas.org</span>
              </div>
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <MapPin className="w-4 h-4 text-odas-yellow flex-shrink-0" />
                <span>Abidjan, Côte d'Ivoire</span>
              </div>
            </div>
          </div>

          {/* ── Colonnes de liens ── */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-bold text-odas-yellow text-xs
                             uppercase tracking-widest mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      className="text-white/55 hover:text-white text-sm
                                 transition-colors duration-200 flex items-center gap-1"
                    >
                      {link.label}
                      {link.external && <ExternalLink className="w-3 h-3" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Barre du bas ── */}
      <div className="border-t border-white/10">
        <div className="section-container py-5 flex flex-col md:flex-row
                        items-center justify-between gap-3">
          <p className="text-white/35 text-xs">
            © 2025 Centre ODAS — Tous droits réservés
          </p>
          <p className="text-white/35 text-xs">
            umo.centre-odas.org
          </p>
        </div>
      </div>
    </footer>
  )
}
