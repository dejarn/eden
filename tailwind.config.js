/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Charte Paulo (accueil public + portail parents) — docs/design.md §2
        fond: { DEFAULT: '#E9E5D9', etab: '#F6F7F9' },
        surface: '#FBF9F4',
        encre: '#1F2A44',
        muted: '#5B6070',
        bleu: { DEFAULT: '#304F91', dark: '#253E73', light: '#DCE3F0' },
        vert: { DEFAULT: '#8CA99B', light: '#E4EEE7' },
        orange: { DEFAULT: '#EF9B62', dark: '#E5874A' },
        jaune: { DEFAULT: '#F3D979', light: '#FAF0C8' },
        // Niveaux de préoccupation, charte Paulo — docs/design.md §2.4
        niveau: {
          faible: '#3F6B50',
          'faible-light': '#E4EEE7',
          modere: '#8A5A0B',
          'modere-light': '#F8EBCF',
          eleve: '#9C3B2A',
          'eleve-light': '#F6E0DA',
        },

        // Portail établissement (thème actuel, refonte en cours)
        primary: { DEFAULT: '#2F7F86', dark: '#256970', light: '#E6F2F3' },
        secondary: { DEFAULT: '#6B5FA8', dark: '#584D8F', light: '#EFEDF7' },
        risk: {
          low: '#5FA37A',
          'low-light': '#E8F4EC',
          medium: '#E0A030',
          'medium-light': '#FCF3E1',
          high: '#D0604F',
          'high-light': '#FAE9E6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        titre: ['Fredoka', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        apparition: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        apparition: 'apparition 400ms ease-out both',
      },
    },
  },
  plugins: [],
};
