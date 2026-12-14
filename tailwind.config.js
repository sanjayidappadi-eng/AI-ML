/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: {
          950: '#030712',
          900: '#080F1F',
          850: '#0D172E',
          800: '#111D38',
        },
        cyan: {
          electric: '#00E5FF',
        },
        neon: {
          blue: '#2563FF',
        },
        violet: {
          glow: '#8B5CF6',
        },
        emerald: {
          vital: '#00FF9D',
        },
        alert: {
          red: '#FF365E',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(0, 229, 255, 0.28)',
        'glow-violet': '0 0 24px rgba(139, 92, 246, 0.28)',
        'glow-emerald': '0 0 24px rgba(0, 255, 157, 0.28)',
        'glow-red': '0 0 24px rgba(255, 54, 94, 0.32)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      },
      backdropBlur: {
        glass: '22px',
      },
      animation: {
        'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 18s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
