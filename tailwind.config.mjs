/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0F2A4A',
          secondary: '#1E4E8C',
          accent: '#466d6d',
          accentHover: '#365555',
          logoBlue: 'var(--color-logo-blue)',
        },
        surface: {
          white: '#FFFFFF',
          gray: '#F4F6F9',
        },
        ink: {
          main: '#1E293B',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', 'Inter', 'sans-serif'],
        en: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
