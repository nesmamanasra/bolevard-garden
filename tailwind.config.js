/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Lama Sans"', "sans-serif"],
        body: ['"Cairo"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
