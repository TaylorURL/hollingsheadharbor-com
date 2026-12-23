const MILESTONES = [
  {
    figure: '1999',
    body: 'Mike, a concrete finisher, started Smyrna Ready Mix to service his own concrete needs. The local ready-mix companies were not giving him reliable service. Mike and Melissa scraped together enough money to buy a ready-mix plant, and Mike and his crew put it up in their backyard.',
  },
  {
    figure: '$10,000',
    body: 'He attended an auction in Indiana and purchased five used concrete trucks for $10,000 each.',
  },
  { figure: '3 of 5', body: 'Only three of the trucks made it back to Smyrna.' },
  { figure: '2012', body: 'SRM began to focus on growth through acquisition.' },
  {
    figure: '100+',
    body: 'Over 100 acquisitions have been completed since. A small local producer is now one of the largest ready-mix producers in the country.',
  },
];

function BeginningSection() {
  return (
    <section id="the-beginning" className="scroll-mt-6 bg-surface pb-14 pt-6 md:pb-20 md:pt-10">
      <div className="container-page grid gap-y-8 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:max-xl:grid-cols-[1fr_1.25fr] lg:max-xl:gap-x-12">
        {/* vite.config.js preloads this picture; keep the sizes there matched. */}
        <img
          src="/company-team.webp"
          srcSet="/company-team-400.webp 400w, /company-team.webp 653w"
          sizes="(min-width: 1280px) 550px, (min-width: 1024px) 44vw, 92vw"
          alt="Three of the Hollingshead family in front of an SRM Concrete mixer truck"
          width="653"
          height="411"
          fetchPriority="high"
          className="w-full max-w-[653px] rounded-md"
        />
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <h2 className="section-title">From a backyard to the nation</h2>
          <p className="mt-4 max-w-measure text-lead text-ink-body">
            SRM Concrete is a family-owned and operated ready-mix, aggregates, and cement company
            founded in 1999 by Mike and Melissa Hollingshead. Both grew up with very little, and
            both had a will to succeed.
          </p>
          <dl className="mt-6 border-t border-line-strong">
            {MILESTONES.map((milestone) => (
              <div
                key={milestone.figure}
                className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-b border-line py-4 md:grid-cols-[9rem_1fr] lg:max-xl:grid-cols-[6.5rem_1fr]"
              >
                <dt className="font-display text-2xl font-bold text-accent md:text-3xl lg:max-xl:text-2xl">
                  {milestone.figure}
                </dt>
                <dd className="text-prose text-ink-body">{milestone.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="max-w-[653px]">
          <blockquote className="font-display text-2xl font-semibold leading-snug text-ink md:text-[1.75rem] lg:text-4xl lg:leading-snug">
            &ldquo;We started with nothing. No money, no customers, just a will to work hard and a
            belief that we could achieve anything.&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-prose text-ink-body">
            <span className="block font-semibold text-ink">Mike Hollingshead</span>
            Chairman and Owner, Smyrna Ready Mix
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default BeginningSection;
