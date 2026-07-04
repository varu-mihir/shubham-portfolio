/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: '#050505',
        'purple-glow': '#7B3FE4',
        'blue-glow': '#3B82F6',
        'cyan-glow': '#06B6D4',
        'glass': 'rgba(255,255,255,0.04)',
        'glass-border': 'rgba(255,255,255,0.08)',
      },
      backgroundImage: {
        'aurora-1': 'radial-gradient(ellipse at 20% 50%, rgba(123, 63, 228, 0.15) 0%, transparent 60%)',
        'aurora-2': 'radial-gradient(ellipse at 80% 20%, rgba(59, 130, 246, 0.12) 0%, transparent 60%)',
        'aurora-3': 'radial-gradient(ellipse at 50% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 60%)',
      },
      animation: {
        'aurora': 'aurora 8s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'grain': 'grain 0.5s steps(1) infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        aurora: {
          '0%': { transform: 'translate(0%, 0%) scale(1)' },
          '33%': { transform: 'translate(5%, -5%) scale(1.05)' },
          '66%': { transform: 'translate(-5%, 5%) scale(0.95)' },
          '100%': { transform: 'translate(0%, 0%) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-2%, -5%)' },
          '20%': { transform: 'translate(-7%, 3%)' },
          '30%': { transform: 'translate(4%, -4%)' },
          '40%': { transform: 'translate(-3%, 7%)' },
          '50%': { transform: 'translate(-5%, -2%)' },
          '60%': { transform: 'translate(7%, 4%)' },
          '70%': { transform: 'translate(3%, -6%)' },
          '80%': { transform: 'translate(-4%, 4%)' },
          '90%': { transform: 'translate(5%, -3%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
