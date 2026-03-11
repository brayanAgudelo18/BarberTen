/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        barber: {
          // Paleta sobria y elegante
          dark: '#0f172a', // azul muy oscuro
          charcoal: '#111827', // casi negro
          navy: '#020617',
          gold: '#eab308',
          goldLight: '#facc15',
          cream: '#f9fafb',
          warm: '#e5e7eb',
          accent: '#38bdf8',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 18px 45px rgba(15,23,42,0.35)',
        'card': '0 16px 40px rgba(15,23,42,0.22)',
      },
    },
  },
  plugins: [],
}
