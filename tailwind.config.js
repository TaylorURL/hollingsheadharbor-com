// Colours are set in src/styles/index.css, not here. Tokens are RGB channels so
// opacity modifiers like `bg-surface/60` work.
const channel = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const ramp = (prefix, steps) =>
  Object.fromEntries(steps.map((step) => [step, channel(`${prefix}-${step}`)]));

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { ...ramp('navy', shades), DEFAULT: channel('navy-800') },
        red: { ...ramp('red', shades), DEFAULT: channel('red-600') },
        gray: ramp('gray', shades),
        sand: ramp('sand', [50, 100, 200, 300, 400, 500]),
        mist: ramp('mist', [50, 100, 200]),
        hull: { DEFAULT: channel('hull'), mid: channel('hull-mid') },
        white: channel('white'),
        black: channel('black'),

        surface: {
          DEFAULT: channel('surface'),
          raised: channel('surface-raised'),
          cool: channel('surface-cool'),
          sunken: channel('surface-sunken'),
          warm: channel('surface-warm'),
          accent: channel('surface-accent'),
          field: channel('surface-field'),
        },
        ink: {
          DEFAULT: channel('ink'),
          body: channel('ink-body'),
          muted: channel('ink-muted'),
          subtle: channel('ink-subtle'),
          'on-accent': channel('ink-on-accent'),
        },
        accent: {
          DEFAULT: channel('accent'),
          strong: channel('accent-strong'),
          contrast: channel('accent-contrast'),
        },
        // Already see-through colours, not channels, so opacity modifiers don't apply.
        line: {
          DEFAULT: 'var(--line)',
          strong: 'var(--line-strong)',
          field: 'var(--line-field)',
        },
        danger: {
          DEFAULT: channel('danger'),
          ink: channel('danger-ink'),
          surface: channel('danger-surface'),
        },
      },

      // Archivo falls back to Inter, so a heading waiting on its font already uses one
      // the page has.
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Archivo', 'Inter', 'Inter Fallback', 'system-ui', 'sans-serif'],
      },

      // Each step names its size, leading, tracking, and weight together, so a
      // component picks one name instead of restating four values.
      fontSize: {
        micro: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.14em', fontWeight: '700' }],
        caption: ['0.75rem', { lineHeight: '1.125rem', letterSpacing: '0em', fontWeight: '400' }],
        label: ['0.8125rem', { lineHeight: '1.25rem', letterSpacing: '0em', fontWeight: '600' }],
        prose: ['0.9375rem', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
        lead: ['1.0625rem', { lineHeight: '1.55', letterSpacing: '-0.003em', fontWeight: '400' }],
        control: [
          'var(--control-font-size)',
          { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '400' },
        ],
      },
      letterSpacing: {
        eyebrow: '0.14em',
      },

      maxWidth: {
        page: 'var(--page-max-width)',
        measure: 'var(--measure)',
      },
      minHeight: {
        control: 'var(--control-height)',
      },
      padding: {
        control: 'var(--control-padding-x)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        control: 'var(--control-radius)',
        full: 'var(--radius-full)',
      },

      // Only for things that float: the fixed header, the mobile rail, back-to-top.
      // A static card uses `panel` instead.
      boxShadow: {
        card: '0 1px 1px rgb(var(--shadow-ink) / 0.04), 0 1px 3px -1px rgb(var(--shadow-ink) / 0.07)',
        'card-hover':
          '0 1px 1px rgb(var(--shadow-ink) / 0.05), 0 4px 10px -4px rgb(var(--shadow-ink) / 0.14)',
      },

      transitionTimingFunction: {
        'out-quint': 'var(--ease-out-quint)',
        out: 'var(--ease-out)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
      },

      zIndex: {
        base: 'var(--z-base)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        nav: 'var(--z-nav)',
        overlay: 'var(--z-overlay)',
        modal: 'var(--z-modal)',
        toast: 'var(--z-toast)',
      },

      backgroundImage: {
        'hull-deep': 'linear-gradient(180deg, rgb(var(--hull-mid)) 0%, rgb(var(--hull)) 100%)',
      },
    },
  },
  plugins: [],
};
