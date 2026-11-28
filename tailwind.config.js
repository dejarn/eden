/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Portail établissement
        primary: { DEFAULT: '#2F7F86', dark: '#256970', light: '#E6F2F3' },
        // Portail parents
        secondary: { DEFAULT: '#6B5FA8', dark: '#584D8F', light: '#EFEDF7' },
        fond: '#F6F7F9',
        muted: '#6B7280',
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
      },
    },
  },
  plugins: [],
};
