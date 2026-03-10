import Link from 'next/link'
import { ArrowRight, CheckCircle, BookOpen, Users, Target } from 'lucide-react'

export const metadata = {
  title: 'Le Programme',
  description: 'Découvrez le programme complet de l\'Université Militante ODAS.',
}

// ─── Les 8 modules du programme ──────────────────────────────────────────
const modules = [
  { num: '01', title: 'Introduction au militantisme féministe',
    desc: 'Histoire, cadres théoriques et contextes africains du féminisme militant.' },
  { num: '02', title: 'Droits sexuels et reproductifs',
    desc: 'Cadres juridiques internationaux, régionaux et nationaux. Protocole de Maputo.' },
  { num: '03', title: 'Avortement sécurisé — Faits et science',
    desc: 'Données médicales, méthodes sûres, mythes et réalités.' },
  { num: '04', title: 'Plaidoyer et lobbying',
    desc: 'Techniques de plaidoyer, construction d\'alliances, engagement des décideurs.' },
  { num: '05', title: 'Communication et storytelling',
    desc: 'Narration militante, réseaux sociaux, gestion des médias.' },
  { num: '06', title: 'Sécurité numérique et psychosociale',
    desc: 'Protéger sa sécurité en ligne et prendre soin de sa santé mentale.' },
  { num: '07', title: 'Mobilisation et organisation communautaire',
    desc: 'Stratégies de terrain, organisation de campagnes, coalitions.' },
  { num: '08', title: 'Projet final et certification',
    desc: 'Conception et présentation d\'un projet d\'action concrète.' },
]

const approches = [
  { icon: BookOpen, title: 'Apprentissage progressif',
    desc: 'Les modules se débloquent au fil de votre avancement.' },
  { icon: Users,    title: 'Intelligence collective',
    desc: 'Forums, groupes de coaching, partage d\'expériences entre pairs.' },
  { icon: Target,   title: 'Ancrage dans la pratique',
    desc: 'Exercices concrets, études de cas, projets terrain.' },
]

export default function ProgrammePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-odas-dark via-odas-blue to-odas-light">
        <div className="section-container text-center text-white">
          <span className="badge bg-white/15 border border-white/25 text-white mb-4">
            Le programme
          </span>
          <h1 className="font-heading font-black text-4xl md:text-5xl leading-tight mb-4">
            Un programme conçu<br />
            <span className="text-odas-yellow">pour agir</span>
          </h1>
          <p className="text-white/75 text-lg max-w-xl mx-auto leading-relaxed">
            8 modules intensifs, un coaching personnalisé, une communauté engagée.
            Tout ce qu'il faut pour devenir une militante formée et outillée.
          </p>
        </div>
        <svg viewBox="0 0 1440 50" className="w-full mt-10 block">
          <path d="M0,25 C360,50 1080,0 1440,25 L1440,50 L0,50 Z" fill="#F8F8FF" />
        </svg>
      </section>

      {/* ── APPROCHE PÉDAGOGIQUE ── */}
      <section className="py-16 bg-odas-bg">
        <div className="section-container">
          <h2 className="section-title text-center mb-10">Notre approche</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approches.map((a, i) => {
              const Icon = a.icon
              return (
                <div key={i} className="card text-center">
                  <div className="w-14 h-14 bg-odas-soft rounded-2xl flex items-center
                                  justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-odas-blue" />
                  </div>
                  <h3 className="font-heading font-bold text-odas-blue text-lg mb-2">{a.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{a.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── LES 8 MODULES ── */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Les 8 modules</h2>
            <p className="section-subtitle">
              Chaque module dure environ 2 semaines et combine lectures, vidéos, exercices et échanges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {modules.map((m, i) => (
              <div key={i}
                className="flex gap-5 p-5 rounded-2xl border-2 border-odas-soft
                           hover:border-odas-blue/30 hover:shadow-md transition-all duration-300 group">
                {/* Numéro */}
                <div className="w-12 h-12 bg-odas-blue rounded-xl flex items-center
                                justify-center font-heading font-black text-white text-sm
                                flex-shrink-0 group-hover:scale-110 transition-transform">
                  {m.num}
                </div>
                {/* Texte */}
                <div>
                  <h3 className="font-heading font-bold text-odas-blue mb-1">{m.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-odas-bg">
        <div className="section-container text-center">
          <h2 className="section-title mb-4">Prête à commencer ?</h2>
          <p className="section-subtitle mb-8">
            Les candidatures pour la cohorte 4 sont ouvertes jusqu'à épuisement des places.
          </p>
          <Link href="/candidature" className="btn-primary">
            Soumettre ma candidature <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
