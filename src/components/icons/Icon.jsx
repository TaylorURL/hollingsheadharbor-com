/* FILLED paths are solid shapes, not outlines. The default stroke is 1.75, not 2,
   to match the thin lines around the icons. */
const STROKE = (...d) => ({ d });
const FILLED = (...d) => ({ d, filled: true });

const ICONS = {
  'arrow-up': STROKE('M5 10l7-7m0 0l7 7m-7-7v18'),
  'chevron-right': STROKE('M9 5l7 7-7 7'),
  'chevron-down': STROKE('M19 9l-7 7-7-7'),
  check: STROKE('M5 13l4 4L19 7'),
  'check-circle': STROKE('M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'),
  close: STROKE('M6 18L18 6M6 6l12 12'),
  document: STROKE(
    'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
  ),
  phone: STROKE(
    'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
  ),

  twitter: FILLED(
    'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'
  ),
  linkedin: FILLED(
    'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'
  ),
  facebook: FILLED(
    'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z'
  ),
};

function Icon({ name, className = 'w-5 h-5', strokeWidth = 1.75, ...rest }) {
  const entry = ICONS[name];
  if (!entry) return null;

  const isFilled = entry.filled === true;

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? undefined : 'currentColor'}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {entry.d.map((d) => (
        <path
          key={d}
          d={d}
          {...(isFilled ? null : { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth })}
        />
      ))}
    </svg>
  );
}

export default Icon;
