/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ─── Couleurs officielles ODAS (charte graphique) ───────────────
      colors: {
        'odas-blue':    '#2129BF',   // Bleu principal identitaire
        'odas-dark':    '#37029D',   // Bleu foncé / violet
        'odas-light':   '#009BFF',   // Bleu clair
        'odas-teal':    '#32C8C8',   // Turquoise
        'odas-green':   '#28C896',   // Vert menthe
        'odas-yellow':  '#FFC800',   // Jaune accent
        'odas-bg':      '#F8F8FF',   // Fond légèrement bleuté
        'odas-soft':    '#E8EAFF',   // Fond doux bleu
      },
      // ─── Polices (Montserrat = proche de Biennale de la charte) ──────
      fontFamily: {
        'heading': ['Montserrat', 'sans-serif'],
        'body':    ['Montserrat Alternates', 'sans-serif'],
      },
      // ─── Animations personnalisées ───────────────────────────────────
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'fade-up':   'fadeUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          'from': { opacity: '0', transform: 'translateY(24px)' },
          'to':   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
