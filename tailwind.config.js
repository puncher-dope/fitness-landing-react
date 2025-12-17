import tailwindcss from '@tailwindcss/postcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  experimental: {
    optimizeUniversalDefaults: true
  },
  theme: {
    extend: {},
  },
  plugins: [
    tailwindcss,
  ],
}