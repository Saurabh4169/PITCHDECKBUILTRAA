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
          DEFAULT: '#F5004F',
          hover: '#DE0047',
          light: '#FFD6E2',
          subtle: '#FFF0F4',
          glow: 'rgba(245, 0, 79, 0.2)',
        },
        ink: {
          DEFAULT: '#101828',
          light: '#1F2A37',
        },
        charcoal: {
          DEFAULT: '#374151',
          muted: '#4B5563',
        },
        muted: {
          DEFAULT: '#64748B',
          light: '#94A3B8',
          faint: '#CBD5E1',
        },
        darkpanel: {
          DEFAULT: '#101828',
          card: '#1E293B',
          border: '#334155',
        },
        surface: {
          DEFAULT: '#F7F8FA',
          pure: '#FFFFFF',
          warm: '#FFFDFA',
          light: '#F1F5F9',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'stage-hero': ['52px', { lineHeight: '1.12', fontWeight: '800' }],
        'stage-h1': ['44px', { lineHeight: '1.15', fontWeight: '800' }],
        'stage-h2': ['34px', { lineHeight: '1.2', fontWeight: '800' }],
        'stage-h3': ['24px', { lineHeight: '1.25', fontWeight: '700' }],
        'stage-body': ['18px', { lineHeight: '1.5', fontWeight: '400' }],
        'stage-sub': ['15px', { lineHeight: '1.45', fontWeight: '400' }],
        'stage-tag': ['12px', { lineHeight: '1', fontWeight: '700' }],
      },
      boxShadow: {
        'notch': '0 8px 30px rgba(0, 0, 0, 0.08)',
        'accent-offset': '6px 6px 0px #F5004F',
        'dark-offset': '6px 6px 0px #101828',
      },
    },
  },
  plugins: [],
}
