/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  corePlugins: {
    // The landing page already has a carefully tuned reset in styles.css.
    // Disabling preflight prevents the migration from changing its rendering.
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        ink: "#0d0a16",
        neon: "#e7ef00",
        lilac: "#deb7ff",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
