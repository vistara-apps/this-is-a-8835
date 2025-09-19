/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 35% 15%)',
        text: 'hsl(210 10% 90%)',
        accent: 'hsl(160 70% 50%)',
        danger: 'hsl(0 70% 50%)',
        primary: 'hsl(210 40% 40%)',
        success: 'hsl(150 70% 50%)',
        surface: 'hsl(210 35% 20%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0 0% 0% / 0.1)',
      }
    },
  },
  plugins: [],
}