// Colours are set in src/styles/index.css, not here. Tokens are RGB channels so
// opacity modifiers like `bg-surface/60` work.
const channel = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const ramp = (prefix, steps) =>
  Object.fromEntries(steps.map((step) => [step, channel(`${prefix}-${step}`)]));

export default {
  // Hover styles only where a pointer can hover; a tap would leave them on.
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: ramp('navy', [100, 200, 300, 400, 500, 800, 900]),
        red: ramp('red', [600, 700]),
        gray: ramp('gray', [200, 400]),
        chart: { water: channel('chart-water') },
        white: channel('white'),

        surface: {
          DEFAULT: channel('surface'),
          raised: channel('surface-raised'),
          cool: channel('surface-cool'),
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
        caption: ['0.875rem', { lineHeight: '1.375rem', letterSpacing: '0em', fontWeight: '400' }],
        label: ['0.9375rem', { lineHeight: '1.375rem', letterSpacing: '0em', fontWeight: '600' }],
        prose: ['1rem', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
        lead: ['1.125rem', { lineHeight: '1.55', letterSpacing: '-0.003em', fontWeight: '400' }],
        control: [
          'var(--control-font-size)',
          { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '400' },
        ],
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
        control: 'var(--control-radius)',
        full: 'var(--radius-full)',
      },

      // Only for what floats over the page: the header menus.
      boxShadow: {
        menu: '0 1px 1px rgb(var(--shadow-ink) / 0.05), 0 4px 10px -4px rgb(var(--shadow-ink) / 0.14)',
      },

      transitionTimingFunction: {
        out: 'var(--ease-out)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
      },

      zIndex: {
        sticky: 'var(--z-sticky)',
        modal: 'var(--z-modal)',
      },
    },
  },
  plugins: [],
};
