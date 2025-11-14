/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#032541',
        secondary: '#01b4e4',
        accent: '#90cea1',
      },
    },
  },
  plugins: [],
}

