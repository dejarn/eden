/** @type {import('tailwindcss').Config} */
// Charte Paulo v2 (bleue) — docs/design.md §2
// Desktop (≥ md, 900 px) : style du dashboard ; mobile : style de l'app (concept UI du Drive).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        // Bascule mobile / desktop du concept UI (la sidebar se replie sous 900 px)
        md: '900px',
      },
      colors: {
        // Surfaces et texte
        fond: '#F1F6FC', // sand : fond d'écran
        surface: '#F8FAFD', // card : fond des cartes
        encre: '#14224A', // navy : texte principal
        muted: '#4A5570', // slate : texte secondaire
        ligne: '#C6D4EA', // bordures 1 px
        // Bleus
        bleu: { DEFAULT: '#14224A', 2: '#22336B', light: '#DCEBFF' }, // navy, navy-2, pale
        lien: '#2D4A9E', // blue : surtitres, liens, accents
        sky: { DEFAULT: '#8CC8FF', dark: '#7DB6F4' }, // action principale
        pale: '#DCEBFF',
        survol: '#EAF4FF', // ligne survolée ou sélectionnée
        // Teintes alternées (icônes, avatars, cartes de chiffres) — design.md §2.2
        teinte: { 1: '#DCEBFF', 2: '#C9D9FA', 3: '#B9D9FF', 4: '#8EC1FA', 5: '#9DB8F5', 6: '#CFE3FF', 7: '#BBD0F8' },
        // Couleurs d'information (seules exceptions au bleu)
        ok: { DEFAULT: '#1E6B45', light: '#DDF0E4' },
        alerte: { DEFAULT: '#A3342B', light: '#F8E1DE' },
        niveau: {
          faible: '#1E6B45',
          'faible-light': '#DDF0E4',
          modere: '#8A5A0B',
          'modere-light': '#F8EBCF',
          eleve: '#A3342B',
          'eleve-light': '#F8E1DE',
        },
        // Alias sémantiques utilisés par le portail établissement
        primary: { DEFAULT: '#14224A', dark: '#22336B', light: '#DCEBFF' },
        secondary: { DEFAULT: '#2D4A9E', dark: '#22336B', light: '#DCEBFF' },
        // Gris bleutés : remplacent la palette slate de Tailwind
        slate: {
          50: '#F1F6FC',
          100: '#E1E9F5',
          200: '#C6D4EA',
          300: '#A9B9D4',
          400: '#7F8DA8',
          500: '#5E6A85',
          600: '#4A5570',
          700: '#2F3B5C',
          800: '#14224A',
          900: '#0E1836',
        },
      },
      fontFamily: {
        sans: ['"Nunito Sans"', 'Arial', 'sans-serif'],
        titre: ['"Martina Plantijn"', '"Crimson Pro"', 'Georgia', 'serif'],
      },
      borderRadius: {
        carte: '20px',
      },
      boxShadow: {
        carte: '0 4px 14px rgba(20, 34, 74, 0.08)',
        bouton: '0 6px 16px rgba(45, 74, 158, 0.25)',
        fab: '0 4px 12px rgba(20, 34, 74, 0.25)',
        modale: '0 24px 60px rgba(20, 34, 74, 0.35)',
      },
      keyframes: {
        apparition: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        montee: {
          from: { opacity: '0.6', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        apparition: 'apparition 400ms ease-out both',
        montee: 'montee 180ms ease-out both',
      },
    },
  },
  plugins: [],
};
