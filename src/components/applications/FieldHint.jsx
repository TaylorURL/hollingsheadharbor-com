export function FieldHint({ id, children }) {
  return (
    <p id={id} className="mt-2 text-xs text-ink-muted">
      {children}
    </p>
  );
}
