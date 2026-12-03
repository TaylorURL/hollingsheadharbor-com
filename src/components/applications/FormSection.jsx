export function FormSection({ title, description, children }) {
  return (
    <section className="panel p-6 md:p-8">
      <h3 className="font-display text-2xl font-bold text-ink">{title}</h3>
      {description && <p className="mt-2 text-prose text-ink-muted">{description}</p>}
      <div className="mt-6 space-y-5">{children}</div>
    </section>
  );
}
