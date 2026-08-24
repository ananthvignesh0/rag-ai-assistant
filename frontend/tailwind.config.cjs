/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        dark: {
          50:  'hsl(220, 30%, 95%)',
          100: 'hsl(220, 30%, 85%)',
          200: 'hsl(220, 30%, 70%)',
          300: 'hsl(220, 30%, 55%)',
          400: 'hsl(220, 30%, 40%)',
          500: 'hsl(220, 30%, 28%)',
          600: 'hsl(220, 30%, 18%)',
          700: 'hsl(220, 30%, 12%)',
          800: 'hsl(220, 30%, 8%)',
          900: 'hsl(220, 30%, 5%)',
        },
        accent: {
          50:  'hsl(210, 100%, 95%)',
          100: 'hsl(210, 100%, 85%)',
          200: 'hsl(210, 100%, 75%)',
          300: 'hsl(210, 100%, 65%)',
          400: 'hsl(210, 100%, 60%)',
          500: 'hsl(210, 100%, 55%)',
          600: 'hsl(210, 100%, 45%)',
          700: 'hsl(210, 100%, 35%)',
        },
        surface: {
          DEFAULT: 'hsl(220, 30%, 12%)',
          hover: 'hsl(220, 30%, 16%)',
          active: 'hsl(220, 30%, 20%)',
          border: 'hsl(220, 30%, 22%)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-gradient': `
          radial-gradient(at 40% 20%, hsl(210,100%,30%) 0px, transparent 50%),
          radial-gradient(at 80% 0%, hsl(240,100%,25%) 0px, transparent 50%),
          radial-gradient(at 0% 50%, hsl(200,100%,20%) 0px, transparent 50%)
        `,
      },
      boxShadow: {
        'glow': '0 0 20px hsl(210,100%,60% / 0.3)',
        'glow-sm': '0 0 10px hsl(210,100%,60% / 0.2)',
        'glass': '0 8px 32px hsl(220,30%,0% / 0.3)',
        'glass-lg': '0 20px 60px hsl(220,30%,0% / 0.4)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-left': 'slideLeft 0.3s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'typing': 'typing 1s steps(3) infinite',
        'gradient': 'gradient 6s ease infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        typing: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
