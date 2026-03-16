/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand:    'var(--brand)',
        'brand-2':'var(--brand-2)',
        bg:       'var(--bg)',
        'bg-2':   'var(--bg-2)',
        'bg-3':   'var(--bg-3)',
        surface:  'var(--surface)',
        border:   'var(--border)',
        text:     'var(--text)',
        'text-2': 'var(--text-2)',
        'text-3': 'var(--text-3)',
        success:  'var(--success)',
        warning:  'var(--warning)',
        danger:   'var(--danger)',
        info:     'var(--info)',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      borderRadius: { DEFAULT: '0.75rem', lg: '1rem', xl: '1.25rem', '2xl': '1.5rem' },
      boxShadow: {
        glass: '0 4px 24px 0 rgba(0,0,0,0.18)',
        card:  '0 2px 12px 0 rgba(0,0,0,0.10)',
        glow:  '0 0 24px 0 var(--brand)',
      },
    },
  },
  plugins: [],
}
