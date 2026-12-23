const CORE_VALUES = [
  { title: 'Integrity', body: 'We do what we say and stand behind every load we deliver.' },
  {
    title: 'Innovation',
    body: 'We keep finding better ways to move material, and we change how we work when we do.',
  },
  {
    title: 'Teamwork',
    body: 'Dispatch, deck, and shore run as one operation. Nobody is left to sort it out alone.',
  },
  {
    title: 'Excellence',
    body: 'We hold every shipment to the same standard, at every harbor, on every shift.',
  },
];

function CoreValuesSection() {
  return (
    <section id="core-values" className="bg-surface-cool py-14 md:py-20">
      <div className="container-page">
        <h2 className="section-title">What we stand for</h2>
        <p className="section-lead mt-4 max-w-measure">
          Four principles set when the company started in 1999, and still how we run every shift
          today.
        </p>
        <ul className="-mb-5 mt-8 grid gap-x-16 md:-mb-7 md:grid-cols-2">
          {CORE_VALUES.map((value) => (
            <li key={value.title} className="border-t border-line-strong py-5 md:py-7">
              <h3 className="font-display text-3xl font-bold text-accent md:text-4xl">
                {value.title}
              </h3>
              <p className="mt-2 text-prose text-ink-body md:text-lead">{value.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CoreValuesSection;
