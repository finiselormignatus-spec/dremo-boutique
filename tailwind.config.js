/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f6f5f4",
        paper: "#ffffff",
        ink: "#000000",
        "ink-2": "#31302e",
        muted: "#615d59",
        faint: "#a39e98",
        hairline: "#e6e6e6",
        primary: "#0075de",
        "primary-active": "#005bab",
        indigo: "#213183",
        pink: "#ff64c8",
        sky: "#62aef0",
        lilac: "#d6b6f6",
        teal: "#2a9d99",
        orange: "#dd5b00",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "rgba(0,0,0,0.01) 0 0.175px 1.041px, rgba(0,0,0,0.02) 0 0.8px 2.925px, rgba(0,0,0,0.027) 0 2.025px 7.847px, rgba(0,0,0,0.04) 0 4px 18px",
        lift: "rgba(0,0,0,0.04) 0 4px 18px, rgba(0,0,0,0.05) 0 23px 52px",
      },
    },
  },
  plugins: [],
};
