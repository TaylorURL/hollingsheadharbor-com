export function FieldHint({ id, children }) {
  return (
    <p id={id} className="mt-2 text-caption text-ink-muted">
      {children}
    </p>
  );
}
