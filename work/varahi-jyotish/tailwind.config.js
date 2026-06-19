export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#7B1E1E',
        saffron: '#E67E22',
        gold: '#D4AF37',
        ivory: '#FFF8F0',
        brown: '#3D2B1F',
        muted: '#6E5B4F',
        border: '#E8D9C8',
      },
      fontFamily: {
        display: ['Playfair Display', 'Noto Sans Gujarati', 'serif'],
        sans: ['Inter', 'Noto Sans Gujarati', 'system-ui', 'sans-serif'],
        gujarati: ['Noto Sans Gujarati', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(61, 43, 31, 0.11)',
        gold: '0 18px 45px rgba(212, 175, 55, 0.22)',
      },
    },
  },
  plugins: [],
};
