export function FormSection({ id, number, title, description, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-[4.5rem] border-t border-line-strong pt-8 first-of-type:border-t-0 first-of-type:pt-0 lg:scroll-mt-[1rem] lg:pt-10 lg:first-of-type:pt-0"
    >
      <h3
        id={`${id}-title`}
        tabIndex={-1}
        className="font-display text-2xl font-bold text-ink focus:outline-none md:text-[1.75rem]"
      >
        <span className="figure-tabular mr-2.5 text-accent/55">{number}</span>
        {title}
      </h3>
      {description && <p className="mt-2 text-prose text-ink-muted">{description}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}
