/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "var(--shadow)",
        soft2: "var(--shadow2)"
      },
      borderRadius: {
        xl2: "var(--radius)",
        xl3: "var(--radius2)"
      }
    }
  },
  plugins: []
};
