// ✅ FINAL & CORRECT postcss.config.cjs
const tailwindcss = require('tailwindcss'); // Correct import
const autoprefixer = require('autoprefixer');

module.exports = {
  plugins: [tailwindcss(), autoprefixer()], // Apply Tailwind and Autoprefixer
};
