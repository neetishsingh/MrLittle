import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FFFDF7',
          100: '#FEF9E7',
          200: '#FCF0C3',
          300: '#F9E49A',
          400: '#F5D56B',
          500: '#D4AF37',
          600: '#B8952F',
          700: '#9A7B27',
          800: '#7C621F',
          900: '#5E4917',
          950: '#3D2F0F',
        },
        cream: {
          50: '#FFFEF9',
          100: '#FEFCF3',
          200: '#FDF8E6',
          300: '#FCF4D9',
          400: '#FAF0CC',
          500: '#F8ECBF',
        },
        royal: {
          50: '#F5F3F0',
          100: '#EBE7E1',
          200: '#D7CFC3',
          300: '#C3B7A5',
          400: '#AF9F87',
          500: '#8B7355',
          600: '#6F5C44',
          700: '#534533',
          800: '#372E22',
          900: '#1B1711',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #F5D56B 50%, #D4AF37 100%)',
        'gradient-gold-soft': 'linear-gradient(135deg, #FEF9E7 0%, #FCF0C3 50%, #FEF9E7 100%)',
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'gold': '0 4px 30px rgba(212, 175, 55, 0.3)',
        'gold-lg': '0 10px 50px rgba(212, 175, 55, 0.4)',
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config;
