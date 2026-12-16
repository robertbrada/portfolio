/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },
    extend: {
      colors: {
        'stakebar-2': '#ce5fff',
        'observatory-2': '#5bc0b4',
        'sdp-2': '#3aa3f9',
        'croco-2': '#8fbe20',
        'trezor-2': '#03854D',
        'eigen-2': '#4a63e8',
        'wormhole-1': '#000000',
        'mayan-2': '#3885FF',
        'blinkmate-2': '#8B6CF0',
        'promptbar-2': '#7C5CF5',
        'macaway-2': '#16A34A',
        'joinable-2': '#6A7100',
        'klavi-2': '#295FFC',
        'text-2': '#606d81',
      },
    },
  },
  plugins: [],
};
