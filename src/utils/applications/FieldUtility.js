const CONTROL_IDLE = 'focus:border-accent focus:ring-accent/30';
const CONTROL_INVALID =
  'border-danger bg-danger-surface/60 focus:border-danger focus:ring-danger/30';

export function controlClasses(hasError, extra = '') {
  return `field-control ${hasError ? CONTROL_INVALID : CONTROL_IDLE} ${extra}`.trim();
}

export function describedBy(id, hint, error) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ');
}
