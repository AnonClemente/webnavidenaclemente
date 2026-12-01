/** @type {import('tailwindcss').Config} */
// Tailwind CSS es el framework de estilos utilitarios que usamos.
// Aquí definimos los colores románticos navideños y las fuentes elegantes.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Paleta romántica navideña
        wine: '#722F37',        // rojo vino
        'wine-dark': '#4A1E24', // rojo vino oscuro
        green: '#1B4332',       // verde abeto
        'green-dark': '#0B2A19',// verde abeto oscuro
        cream: '#FDFBF7',       // blanco nieve / crema
        gold: '#C9A227',        // dorado suave
        pink: '#E8A0BC',        // rosa romántico
        snow: '#FFFFFF',
        night: '#0F172A',       // azul noche muy oscuro para el fondo
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],        // cartas y títulos elegantes
        handwritten: ['"Caveat"', 'cursive'],                     // letra manuscrita
        sans: ['"Lato"', 'system-ui', 'sans-serif'],              // textos claros
      },
      spacing: {
        128: '32rem',
        144: '36rem',
      },
    },
  },
  plugins: [],
}
