import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'report-green': '#29a366',
        'text-gray': '#4e4e4e',
        'coral-red': '#e74c3c',
        'accounting-red': '#a32929',
        'audit-purple': '#741daf',
      },
      fontFamily: {
        'raleway': ['var(--font-raleway)', 'sans-serif'],
        'poppins': ['var(--font-poppins)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config; 