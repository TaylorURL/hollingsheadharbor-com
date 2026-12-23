import { Link } from 'react-router-dom';
import Icon from '../../components/icons/Icon';
import SEO from '../../components/seo/SEO';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import {
  PHONE_DISPLAY,
  PHONE_NUMBER,
  SITE_ORIGIN,
} from '../../constants/companies/CompanyConstants';

const PLACES = [
  { to: '/', label: 'Home', detail: 'The map of our 13 harbors' },
  { to: '/equipment', label: 'Equipment', detail: 'Boats and barges for bulk cargo' },
  { to: '/careers', label: 'Careers', detail: 'Wheelman and deckhand jobs' },
  { to: '/contact', label: 'Contact Us', detail: 'Phone, email and both offices' },
];

function NotFoundView() {
  return (
    <div className="pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          title: 'Page Not Found | Hollingshead Harbor',
          description:
            'That page is not on this site. Head back to the home page for marine transportation and harbor services, or call the office and we will point the way.',
          canonical: `${SITE_ORIGIN}/`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          noindex: true,
        }}
      />

      <div className="container-page grid gap-8 py-10 md:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h1 className="page-title">This page is not here</h1>
          <p className="section-lead mt-3 max-w-measure">
            The address may be mistyped, or the page may have moved. Pick a page, or call us and we
            will point you the right way.
          </p>
          <a href={`tel:${PHONE_NUMBER}`} className="btn-secondary mt-6 w-full sm:w-auto">
            <Icon name="phone" className="h-4 w-4" />
            Call {PHONE_DISPLAY}
          </a>
        </div>

        <nav aria-label="Pages to Try">
          <ul className="border-t border-line-strong">
            {PLACES.map((place) => (
              <li key={place.to} className="border-b border-line">
                <Link
                  to={place.to}
                  className="pressable group flex min-h-control items-center gap-4 py-3.5"
                >
                  <span className="flex-1 md:grid md:grid-cols-[10rem_1fr] md:items-baseline md:gap-4">
                    <span className="block font-display text-lg font-bold text-accent underline-offset-4 group-hover:underline md:text-xl">
                      {place.label}
                    </span>
                    <span className="block text-prose text-ink-body">{place.detail}</span>
                  </span>
                  <Icon name="chevron-right" className="h-5 w-5 shrink-0 text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default NotFoundView;
