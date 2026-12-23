import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/navigation/Breadcrumbs';
import Icon from '../../components/icons/Icon';
import SEO from '../../components/seo/SEO';
import equipment from '../../constants/equipment/EquipmentConstants.json';
import {
  PHONE_DISPLAY,
  PHONE_NUMBER,
  SITE_ORIGIN,
} from '../../constants/companies/CompanyConstants';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import FleetSection from './parts/FleetSection';

const OPERATED = [
  { term: 'Towboats', detail: 'For hire, sized to your route and tonnage.' },
  {
    term: 'Dry Cargo Barges',
    detail: 'For bulk dry cargo, on charter for a short run or for the season.',
  },
  {
    term: 'Harbors',
    detail: 'In Alabama, Florida, Michigan, Ohio, Tennessee and Texas.',
  },
];

const FIT_FACTORS = [
  { term: 'Draft', detail: 'how deep the loaded hull sits in the water' },
  { term: 'Air Draft', detail: 'how high the boat stands above the water' },
  { term: 'Tonnage', detail: 'how much cargo there is to move' },
  { term: 'Lock Clearance', detail: 'the room inside each lock on the way' },
  { term: 'Bridge Clearance', detail: 'the room under each bridge on the way' },
];

const SENT_BACK = [
  { term: 'Dimensions', detail: 'of the boat and each barge' },
  { term: 'Horsepower', detail: 'of the boat' },
  { term: 'Availability', detail: 'of both, for your route' },
];

function RuledList({ items, className = '' }) {
  return (
    <dl className={`border-t border-line-strong ${className}`}>
      {items.map((item) => (
        <div
          key={item.term}
          className="grid grid-cols-[9.5rem_1fr] items-baseline gap-4 border-b border-line py-3.5 md:grid-cols-[13rem_1fr] lg:max-xl:grid-cols-[11rem_1fr]"
        >
          <dt className="font-display text-lg font-bold text-ink md:text-xl">{item.term}</dt>
          <dd className="text-balance text-prose text-ink-body">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function OperatedSection() {
  return (
    <section className="container-page grid gap-6 pb-14 pt-8 md:pb-20 md:pt-12 lg:grid-cols-[23rem_1fr] lg:gap-16 xl:gap-24">
      <div>
        <h2 className="section-title">What we operate</h2>
        <p className="section-lead mt-4">
          Hollingshead Harbor runs towboats and dry cargo barges through 13 harbors across 6 states.
        </p>
        <Link to="/about" className="text-link mt-1 inline-flex min-h-control items-center">
          About Hollingshead Harbor
        </Link>
      </div>
      <RuledList items={OPERATED} className="self-start" />
    </section>
  );
}

function FitSection() {
  return (
    <section className="border-t border-line py-14 md:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="section-title">What decides which boat and barges fit</h2>
          <p className="section-lead mt-4">
            We assign equipment to the route, by these five things.
          </p>
          <RuledList items={FIT_FACTORS} className="mt-6" />
        </div>
        <img
          src="/marine-operations-660.webp"
          srcSet="/marine-operations-400.webp 400w, /marine-operations-660.webp 660w"
          sizes="(min-width: 1280px) 550px, (min-width: 1024px) 44vw, 92vw"
          alt="A green material handler loading an open dry cargo barge from a river bulkhead"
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

// Shown while EquipmentConstants.json is empty.
function SpecsOnRequestSection() {
  return (
    <section className="border-t border-line py-14 md:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="section-title">Specifications on request</h2>
          <p className="section-lead mt-4 max-w-measure">
            Call or email with your route and tonnage. We will send the details of the equipment
            that fits.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${PHONE_NUMBER}`} className="btn-secondary">
              <Icon name="phone" className="h-4 w-4" />
              Call {PHONE_DISPLAY}
            </a>
            <Link to="/contact" className="btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-base font-semibold text-ink-muted">What we send back</h3>
          <RuledList items={SENT_BACK} />
        </div>
      </div>
    </section>
  );
}

function EquipmentView() {
  return (
    <div className="pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          title: 'Equipment | Hollingshead Harbor Towboats and Barges',
          description:
            'Towboats and barges moving bulk cargo on the inland river system and the Gulf. Ask for the dimensions, horsepower, and availability that fit your route.',
          canonical: `${SITE_ORIGIN}/equipment`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          breadcrumb: [{ name: 'Equipment', path: '/equipment' }],
        }}
      />
      <Breadcrumbs trail={[{ name: 'Equipment', path: '/equipment' }]} />

      <div className="container-page">
        <h1 className="page-title lg:pt-3">Equipment</h1>
        <p className="section-lead mt-3 max-w-measure text-balance">
          The fleet is towboats and barges, moving bulk cargo on the inland river system and the
          Gulf.
        </p>
        {/* vite.config.js preloads this picture; keep the sizes there matched.
            The phone crop runs from the boat's stern to the third barge. */}
        <img
          src="/towboat-barges.webp"
          srcSet="/towboat-barges-768.webp 768w, /towboat-barges-1280.webp 1280w, /towboat-barges.webp 1920w"
          sizes="(min-width: 1280px) 1216px, (min-width: 768px) 94vw, 128vw"
          alt="A white towboat pushing a long string of barges piled with stone past low green marsh"
          width="1920"
          height="600"
          fetchPriority="high"
          className="mt-5 aspect-[47/20] w-full rounded-md object-cover object-[22%_50%] md:mt-6 md:aspect-auto md:h-auto"
        />
      </div>

      <OperatedSection />
      <FitSection />
      {equipment.length > 0 ? <FleetSection equipment={equipment} /> : <SpecsOnRequestSection />}
    </div>
  );
}

export default EquipmentView;
