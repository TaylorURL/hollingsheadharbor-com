import { Link } from 'react-router-dom';

const SERVICES = [
  {
    title: 'Vessels for Hire',
    body: 'A boat sized to your route and tonnage.',
    link: { to: '/equipment', text: 'See Our Equipment' },
  },
  {
    title: 'Barges for Charter',
    body: 'Inland barge capacity, for a short run or for the season.',
  },
  {
    title: 'Shipping Plans',
    body: 'We pair the right vessel with the right port for the job.',
  },
];

/* The first two columns start under the boat and under its barges in the photograph, and a
   line ties each to what it names. */
function ServicesSection() {
  return (
    <section className="bg-surface pt-14 md:pt-20">
      <div className="container-page">
        <h2 className="section-title max-w-3xl">
          Hire the boat, charter the barges, or have us plan the trip
        </h2>
        <p className="section-lead mt-4 max-w-measure">
          We move bulk dry cargo. Our harbors put it on the water without a long haul first.
        </p>
      </div>

      <div className="container-page mt-8 md:mt-10">
        <img
          src="/towboat-barges.webp"
          srcSet="/towboat-barges-768.webp 768w, /towboat-barges-1280.webp 1280w, /towboat-barges.webp 1920w"
          sizes="(min-width: 1280px) 1216px, (min-width: 768px) 94vw, 131vw"
          alt="A white towboat pushing a long string of barges piled with stone past low green marsh"
          width="1920"
          height="600"
          loading="lazy"
          decoding="async"
          className="aspect-[9/4] w-full rounded-md object-cover object-[19%_100%] md:aspect-auto md:object-center"
        />
        <ul className="md:grid md:grid-cols-[38%_34%_28%]">
          {SERVICES.map((service) => (
            <li
              key={service.title}
              className="border-b border-line py-5 last:border-b-0 md:border-b-0 md:py-0"
            >
              <div className="md:ml-6 md:border-l md:border-line-strong md:pl-5 md:pr-6 md:pt-8">
                <h3 className="font-display text-xl font-bold md:text-2xl">{service.title}</h3>
                <p className="mt-1.5 text-prose text-ink-body">{service.body}</p>
                {service.link && (
                  <Link
                    to={service.link.to}
                    className="text-link mt-1 inline-flex min-h-control items-center"
                  >
                    {service.link.text}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ServicesSection;
