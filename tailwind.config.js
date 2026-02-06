/** @type {import('tailwindcss').Config} */
module.exports = {
  // Configuração para expo
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Paleta de tons de rosa para o tema feminino
        'brand-light': '#FFF0F5', // Lavender Blush
        'brand-soft': '#FFB6C1', // Light Pink
        'brand-primary': '#FF69B4', // Hot Pink
        'brand-dark': '#C71585', // Medium Violet Red
        'brand-accent': '#DB7093', // Pale Violet Red
        'bg-primary': '#FFFFFF',
        'bg-secondary': '#FFF5F8',
        'text-primary': '#4A4A4A',
        'text-secondary': '#8A8A8A',
      },
      fontFamily: {
        // Adicionar fontes se necessário posteriormente
      }
    },
  },
  plugins: [],
}
