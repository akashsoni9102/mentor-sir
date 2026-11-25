/** @type 
{import('tailwindcss').Config}
 */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '475px',     // Extra small devices (large phones)
      'sm': '640px',     // Small devices (tablets)
      'md': '768px',     // Medium devices (small laptops)
      'lg': '1024px',    // Large devices (desktops)
      'xl': '1280px',    // Extra large devices (large desktops)
      '2xl': '1536px',   // 2X large devices (larger desktops)
      '3xl': '1920px',   // 3X large devices (ultra-wide)
      '4xl': '2560px',   // 4X large devices (4K displays)
    },
    extend: {
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      spacing: {
        '18': '4.5rem',   // Custom spacing for logo sizes
        '22': '5.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
    },
  },
  plugins: [],
}