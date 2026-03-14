/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#07b',
        secondary: '#9d69d5',
        accent: '#fea852',
      },
      fontFamily: {
        sans: ['PingFang SC', 'Hiragino Sans GB', 'Helvetica Neue', 'Microsoft YaHei', 'WenQuanYi Micro Hei', 'sans-serif'],
      },
      animation: {
        'webload': 'webload 1.5s ease-in-out 1s forwards',
        'spin-slow': 'spin 1s ease-in-out',
      },
      keyframes: {
        webload: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
