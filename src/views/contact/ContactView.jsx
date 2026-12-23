import { Link } from 'react-router-dom';
import LazyHarborChart from '../../components/harbors/LazyHarborChart';
import {
  CONTACT_EMAIL,
  OFFICES,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  SERVICE_AREAS,
  SITE_ORIGIN,
} from '../../constants/companies/CompanyConstants';
import { QUOTE_DETAILS } from '../../constants/quotes/QuoteConstants';
import HARBORS from '../../constants/harbors/HarborConstants.json';
import Breadcrumbs from '../../components/navigation/Breadcrumbs';
import SEO from '../../components/seo/SEO';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import { shortHarborName } from '../../utils/harbors/HarborNameUtility';

const HARBORS_BY_STATE = SERVICE_AREAS.map((state) => ({
  ...state,
  harbors: HARBORS.filter((harbor) => harbor.state === state.code).map(shortHarborName),
}));

const CHART_EDGE_PX = 6;

// The side margins hold the names of the outermost harbors.
const chartLayout = ({ width, height }) => ({
  frame: { left: 74, right: width - 94, top: 24, bottom: height - 24 },
  focus: { x: width / 2, y: height / 2 },
  area: {
    left: CHART_EDGE_PX,
    right: width - CHART_EDGE_PX,
    top: CHART_EDGE_PX,
    bottom: height - CHART_EDGE_PX,
  },
  blocked: [],
});

function ContactLines() {
  return (
    <>
      <p className="section-lead mt-3">One number reaches both offices.</p>
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="pressable figure-tabular -ml-[0.04em] mt-3 inline-block whitespace-nowrap font-display text-[clamp(2.25rem,12.8vw,7.5rem)] font-bold leading-[1.1] tracking-tight text-accent underline-offset-8 hover:underline md:mt-5"
      >
        {PHONE_DISPLAY}
      </a>
      <dl className="mt-3 grid grid-cols-[auto_auto] justify-between gap-x-4 border-t border-line-strong md:mt-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-x-12">
        <div className="col-span-2 border-b border-line py-3 md:py-5 lg:col-span-1 lg:border-b-0">
          <dt className="font-display text-lg font-bold text-ink md:text-xl">Email</dt>
          <dd>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-link inline-flex min-h-control items-center text-lead font-semibold md:min-h-0 md:pt-1"
            >
              {CONTACT_EMAIL}
            </a>
          </dd>
        </div>
        {OFFICES.map((office) => (
          <div key={office.id} className="py-4 md:py-5">
            <dt className="font-display text-lg font-bold text-ink md:text-xl">{office.name}</dt>
            <dd>
              <address className="mt-1 text-prose not-italic text-ink-body">
                {office.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function QuoteDetails() {
  return (
    <div className="mt-10 grid gap-6 md:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <h2 className="section-title">What to have ready for a quote</h2>
        <p className="section-lead mt-4 max-w-measure">
          These four decide the routing and the equipment.
        </p>
        <p className="mt-4 max-w-measure text-prose text-ink-body">
          For a move already under way, give the boat or barge name to reach the people running it.
        </p>
      </div>
      <dl className="border-t border-line-strong">
        {QUOTE_DETAILS.map((item) => (
          <div
            key={item.term}
            className="grid grid-cols-[9.5rem_1fr] items-baseline gap-4 border-b border-line py-3.5 md:grid-cols-[13rem_1fr]"
          >
            <dt className="font-display text-lg font-bold text-ink md:text-xl">{item.term}</dt>
            <dd className="text-prose text-ink-body">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function WhereWeWorkSection() {
  return (
    <section id="where-we-work" className="border-t border-line bg-surface py-14 md:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="section-title">The states the harbor network reaches</h2>
          <p className="section-lead mt-4 max-w-measure">
            The harbor network reaches {SERVICE_AREAS.length} states, on the inland rivers, the Gulf
            coast and the Great Lakes.
          </p>
          <p className="mt-4 max-w-measure text-prose text-ink-body">
            A move anywhere in it starts on the same number, and dispatch takes it from there.
          </p>
          <dl className="mt-6 border-t border-line-strong">
            {HARBORS_BY_STATE.map((state) => (
              <div
                key={state.code}
                className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-b border-line py-3.5 md:grid-cols-[9rem_1fr]"
              >
                <dt className="font-display text-lg font-bold text-ink">{state.name}</dt>
                <dd className="flex flex-wrap gap-x-1.5 text-prose text-ink-body">
                  {state.harbors.map((name, index) => (
                    <span key={name}>
                      {name}
                      {index < state.harbors.length - 1 && ','}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {/* A picture only: the list beside it names every harbor. */}
        <div className="pointer-events-none relative h-96 overflow-hidden rounded-md border border-line md:h-[36rem] lg:h-auto lg:min-h-[34rem]">
          <LazyHarborChart harbors={HARBORS} layoutFor={chartLayout} />
        </div>
      </div>
    </section>
  );
}

function HiringSection() {
  return (
    <section id="hiring" className="border-t border-line bg-surface">
      <div className="container-page flex flex-col items-start gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-xl font-bold md:text-2xl">
          We are hiring wheelmen and deckhands
        </h2>
        <Link to="/careers" className="btn-outline">
          See Open Positions
        </Link>
      </div>
    </section>
  );
}

function ContactView() {
  return (
    <div className="pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          title: 'Contact Hollingshead Harbor | Call or Email Us',
          description:
            'Phone, email, and addresses for the Murfreesboro and San Leon offices. Call with your route and tonnage and we will get you to the right person.',
          canonical: `${SITE_ORIGIN}/contact`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          breadcrumb: [{ name: 'Contact Us', path: '/contact' }],
        }}
      />
      <Breadcrumbs trail={[{ name: 'Contact Us', path: '/contact' }]} />
      <div className="container-page pb-14 md:pb-20">
        <h1 className="page-title lg:pt-3">Contact us</h1>
        <section id="reach-us" aria-label="Phone and Offices" className="scroll-mt-[1rem]">
          <ContactLines />
          <QuoteDetails />
        </section>
      </div>
      <WhereWeWorkSection />
      <HiringSection />
    </div>
  );
}

export default ContactView;
