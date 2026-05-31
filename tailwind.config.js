
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        
        brand: {
          light: '#f3e8ff', 
          DEFAULT: '#7c3aed', 
          dark: '#6d28d9', 
        },
        neutral: {
          light: '#fafafa', 
          DEFAULT: '#ffffff', 
        }
      }
    },
  },
  plugins: [require("daisyui")],
  
  daisyui: {
    themes: [
      {
        customtheme: {
          "primary": "#7c3aed",
          "secondary": "#db2777",
          "accent": "#10b981",
          "neutral": "#3d4451",
          "base-100": "#ffffff", 
          "info": "#2094f3",
          "success": "#009485",
          "warning": "#ff9900",
          "error": "#ff5724",
        },
      },
    ],
  },
}