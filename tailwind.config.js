/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Hover styles only apply on devices that can hover, so touch screens never get "stuck" hovers.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ink: '#26303F',
        soft: '#4A5568',
        muted: '#667085',
        line: '#E6EAF2',
        accent: { DEFAULT: '#1B7F79', dark: '#0F5A56', light: '#9BD7D2' },
        lav: '#F3F0FF',
        sky: '#DCEBFF',
        mint: '#E2F6EE',
        peach: '#FFEEE2',
        butter: '#FFF6D6',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        body: ['"Public Sans"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      // Every size carries its own line-height, tracking and weight. No default scaling.
      fontSize: {
        display: ['clamp(2.75rem, 5.6vw, 5rem)', { lineHeight: '0.95', letterSpacing: '-0.035em', fontWeight: '700' }],
        h2: ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.04', letterSpacing: '-0.025em', fontWeight: '700' }],
        h3: ['1.5rem', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
        h4: ['1.125rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        stat: ['clamp(1.25rem, 2.4vw, 1.5rem)', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '700' }],
        lead: ['clamp(1.0625rem, 1.6vw, 1.25rem)', { lineHeight: '1.55', letterSpacing: '-0.005em' }],
        body: ['1.0625rem', { lineHeight: '1.65', letterSpacing: '0' }],
        sm2: ['0.9375rem', { lineHeight: '1.55', letterSpacing: '0' }],
        small: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.005em' }],
      },
      boxShadow: {
        card: '0 1px 0 #E6EAF2, 0 30px 54px -26px rgba(60,50,120,.45)',
        photo: '0 24px 40px -28px rgba(60,50,120,.5)',
        form: '0 36px 60px -36px rgba(60,50,120,.55)',
      },
      transitionTimingFunction: { 'out-expo': 'cubic-bezier(.22,.7,.2,1)' },
      keyframes: {
        rise: { '0%': { transform: 'translateY(108%)' }, '100%': { transform: 'none' } },
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'none' } },
        swing: {
          '0%': { transform: 'rotate(-11deg)' },
          '18%': { transform: 'rotate(7deg)' },
          '38%': { transform: 'rotate(-4deg)' },
          '58%': { transform: 'rotate(2.2deg)' },
          '78%': { transform: 'rotate(-1deg)' },
          '100%': { transform: 'rotate(0)' },
        },
        idle: { '0%,100%': { transform: 'rotate(-0.9deg)' }, '50%': { transform: 'rotate(0.9deg)' } },
        drift1: { to: { transform: 'translate(-70px,60px) scale(1.14)' } },
        drift2: { to: { transform: 'translate(90px,-50px) scale(1.16)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
        bob: { '50%': { transform: 'translateY(-4px)' } },
        drip: {
          '0%': { transform: 'translateY(-6px)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translateY(22px)', opacity: '0' },
        },
      },
      animation: {
        rise: 'rise 1.05s cubic-bezier(.22,.7,.2,1) both',
        'fade-up': 'fadeUp .9s cubic-bezier(.22,.7,.2,1) both',
        swing: 'swing 2.6s cubic-bezier(.22,.7,.2,1) .35s both, idle 7s ease-in-out 3.2s infinite',
        drift1: 'drift1 14s ease-in-out infinite alternate',
        drift2: 'drift2 18s ease-in-out infinite alternate',
        marquee: 'marquee 38s linear infinite',
        bob: 'bob 2.6s ease-in-out infinite',
        drip: 'drip 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
