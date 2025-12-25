/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",           // Scans all HTML templates and TypeScript files
    "./src/app/**/*.{html,ts}",       // Extra safety for Angular components
    "./src/**/*.component.html"       // Explicit component templates
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}