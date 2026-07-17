import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0F172A',
          900: '#1E293B',
          800: '#27364B',
        },
        gold: '#D4AF37',
        porcelain: '#F8FAFC',
        mist: '#CBD5E1',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 24px 70px rgba(15, 23, 42, 0.13)',
        card: '0 18px 45px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        brand: '1.35rem',
      },
      backgroundImage: {
        'navy-radial': 'radial-gradient(circle at 20% 15%, rgba(212, 175, 55, 0.13), transparent 30%), linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
