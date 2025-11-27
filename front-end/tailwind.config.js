/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-purple': '#6366f1',
        'primary-purple-dark': '#4f46e5',
        'primary-blue': '#3b82f6',
        'primary-blue-light': '#60a5fa',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
      },
    },
  },
  plugins: [],
}


