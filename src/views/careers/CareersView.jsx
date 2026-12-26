import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import ApplicationForm from '../../components/applications/ApplicationForm';
import positions from '../../constants/careers/PositionConstants.json';
import Breadcrumbs from '../../components/navigation/Breadcrumbs';
import SEO from '../../components/seo/SEO';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import { SITE_ORIGIN } from '../../constants/companies/CompanyConstants';

function DetailList({ title, items }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-4">
      <h4 className="text-base font-semibold text-ink">{title}</h4>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-prose text-ink-body">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function PositionRow({ position }) {
  return (
    <article className="border-b border-line py-3 lg:py-4">
      <h3 className="font-display text-xl font-bold text-ink md:text-2xl">{position.title}</h3>
      {position.summary && <p className="mt-3 text-prose text-ink-body">{position.summary}</p>}
      <DetailList title="What You'll Do" items={position.responsibilities} />
      <DetailList title="What You'll Need" items={position.requirements} />
    </article>
  );
}

function CareersView() {
  const [progressSlot, setProgressSlot] = useState(null);
  const applicationRef = useRef(null);
  const { setIsRailHidden } = useOutletContext();

  // The rail's own button would compete with Submit and take an applicant back to the start.
  useLayoutEffect(() => {
    setIsRailHidden(true);
    const observer = new IntersectionObserver(([entry]) => setIsRailHidden(entry.isIntersecting));
    observer.observe(applicationRef.current);
    return () => {
      observer.disconnect();
      setIsRailHidden(false);
    };
  }, [setIsRailHidden]);

  return (
    <div className="pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          title: 'Careers | Wheelman and Deckhand Jobs on the Water',
          description:
            'Apply online for wheelman and deckhand work at Hollingshead Harbor. The application is the same one we use on paper and takes about fifteen minutes.',
          canonical: `${SITE_ORIGIN}/careers`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          breadcrumb: [{ name: 'Careers', path: '/careers' }],
        }}
      />
      <Breadcrumbs trail={[{ name: 'Careers', path: '/careers' }]} />

      <div className="container-page pb-16 lg:pb-24">
        <h1 className="page-title lg:pt-3">Wheelman and deckhand jobs</h1>
        {/* vite.config.js preloads this picture; keep the sizes there matched. */}
        <img
          src="/towboat-band.webp"
          srcSet="/towboat-band-768.webp 768w, /towboat-band-1280.webp 1280w, /towboat-band.webp 1920w"
          sizes="(min-width: 1280px) 1216px, (min-width: 768px) 94vw, 740px"
          alt="A white towboat pushing a long string of barges piled with stone"
          width="1920"
          height="350"
          fetchPriority="high"
          className="mt-4 h-32 w-full rounded-md object-cover object-[6%_100%] md:mt-6 md:h-auto"
        />

        <div className="lg:mt-10 lg:grid lg:grid-cols-[23rem_1fr] lg:gap-16 xl:gap-24">
          <div>
            <section id="open-positions" className="mt-5 scroll-mt-[1.5rem] lg:mt-0">
              <h2 className="text-base font-semibold text-ink-muted lg:border-b lg:border-line-strong lg:pb-3">
                Open Positions
              </h2>
              <div className="grid grid-cols-2 gap-x-6 lg:block">
                {positions.map((position) => (
                  <PositionRow key={position.id} position={position} />
                ))}
              </div>
              <p className="mt-4 hidden text-prose text-ink-muted lg:block">
                Applications go straight to our hiring office. For questions about a job,{' '}
                <Link to="/contact" className="text-link">
                  call or email the office
                </Link>
                .
              </p>
            </section>
            <div
              ref={setProgressSlot}
              className="hidden lg:sticky lg:top-[calc(var(--header-offset-wide)+2rem)] lg:mt-12 lg:block"
            />
          </div>

          <section
            ref={applicationRef}
            id="application"
            className="group mt-8 scroll-mt-[1rem] lg:mt-0 lg:scroll-mt-[1.5rem]"
          >
            <div className="group-has-[[data-sent]]:hidden">
              <h2 className="section-title">Apply online</h2>
              <p className="mb-5 mt-2 text-prose text-ink-body lg:mb-10 lg:text-lead">
                The same application we use on paper. It takes about fifteen minutes. Have your
                employment history with you.
              </p>
            </div>
            <ApplicationForm progressSlot={progressSlot} />
            <p className="mt-10 text-prose text-ink-muted lg:hidden">
              For questions about a job,{' '}
              <Link to="/contact" className="text-link">
                call or email the office
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CareersView;
