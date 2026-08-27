/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Le puse nombres en español a mis colores para acordarme mas facil
      colors: {
        fondo: "#0B2027",
        superficie: "#13323C",
        borde: "#1E4C58",
        mostaza: "#F4B942",
        agua: "#4FB3A5",
        crema: "#F1EDE4",
      },
      fontFamily: {
        titulo: ["'Space Grotesk'", "sans-serif"],
        texto: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
