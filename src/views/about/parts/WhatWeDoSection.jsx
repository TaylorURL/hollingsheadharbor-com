const SERVICES = [
  {
    title: 'Vessels for Hire',
    body: 'Professional maritime transport sized to your route and tonnage.',
  },
  {
    title: 'Barges for Charter',
    body: 'Inland-waterway barge capacity, available short-term or by the season.',
  },
  {
    title: 'Shipping Plans',
    body: 'Tailored logistics that pair the right vessel with the right port for the job.',
  },
];

function WhatWeDoSection() {
  return (
    <section id="what-we-do" className="border-t border-line bg-surface py-14 md:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="section-title">Bulk dry cargo, through harbors in six states</h2>
          <p className="section-lead mt-4 max-w-measure">
            Hollingshead Harbor moves bulk dry cargo through a network of ports in Alabama, Florida,
            Michigan, Ohio, Tennessee, and Texas, as part of the SRM family.
          </p>
          <ul className="mt-6 border-t border-line-strong">
            {SERVICES.map((service) => (
              <li key={service.title} className="border-b border-line py-4">
                <h3 className="font-display text-lg font-bold text-ink md:text-xl">
                  {service.title}
                </h3>
                <p className="mt-1 text-prose text-ink-body">{service.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <img
          src="/marine-operations-660.webp"
          srcSet="/marine-operations-400.webp 400w, /marine-operations-660.webp 660w"
          sizes="(min-width: 1280px) 550px, (min-width: 1024px) 44vw, 92vw"
          alt="A green material handler on a river bulkhead reaching into an open barge of aggregate"
          width="660"
          height="630"
          loading="lazy"
          decoding="async"
          className="w-full max-w-[660px] rounded-md"
        />
      </div>
    </section>
  );
}

export default WhatWeDoSection;
