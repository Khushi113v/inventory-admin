// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': '#F8F9FA',
        'app-accent': '#007BFF',
        'app-text': '#343A40',
        'app-card': '#E9ECEF',
      },
    },
  },
};