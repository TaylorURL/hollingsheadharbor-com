import { Link } from 'react-router-dom';
import Icon from '../icons/Icon';
import { SITE_NAV } from '../../constants/navigation/NavigationConstants';
import {
  BUSINESS_LEGAL_NAME,
  BUSINESS_NAME,
  CONTACT_EMAIL,
  MAIN_WEBSITE_URL,
  OFFICES,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  SOCIAL_LINKS,
} from '../../constants/companies/CompanyConstants';
import { currentYear } from '../../utils/time/LocalTimeUtility';

const LEGAL_LINKS = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Use' },
];

const LINK = 'pressable underline-offset-4 hover:underline';
const TAP_ROW = 'inline-flex min-h-control items-center md:min-h-0';

/* Name, address and phone must match the LocalBusiness markup exactly: local search
   treats a second spelling as a second business. Children render inside the footer's background. */
function Footer({ children }) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_auto] lg:gap-12 lg:py-14">
        <div className="max-w-sm">
          <img
            src="/logo.png"
            srcSet="/logo-380.png 380w, /logo.png 760w"
            sizes="190px"
            alt={BUSINESS_NAME}
            width="760"
            height="200"
            loading="lazy"
            decoding="async"
            className="h-[50px] w-auto"
          />
          <p className="mt-5 text-prose text-ink-muted">
            Moving bulk cargo through 13 harbors across 6 states. The marine arm of SRM,
            family-owned since 1999.
          </p>
          <div className="-ml-3 mt-3 flex">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="pressable flex h-11 w-11 items-center justify-center rounded-sm text-accent hover:bg-surface-accent"
              >
                <Icon name={link.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-base font-semibold text-ink">{BUSINESS_LEGAL_NAME}</p>
          <p className="mt-1 md:mt-3">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className={`${LINK} ${TAP_ROW} font-semibold text-accent`}
            >
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="md:mt-2">
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${LINK} ${TAP_ROW} text-ink-body`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div className="space-y-5">
          {OFFICES.map((office) => (
            <address key={office.id} className="not-italic text-ink-body">
              <span className="block font-semibold text-ink">{office.name}</span>
              {office.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          ))}
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 md:block md:space-y-2">
            {SITE_NAV.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={`${LINK} ${TAP_ROW} text-ink-body`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-x-8 gap-y-1 py-4 text-caption text-ink-muted md:flex-row md:items-center md:justify-between">
          <span>
            &copy; {currentYear()} {BUSINESS_NAME}. All rights reserved.
          </span>
          <span className="flex flex-wrap items-center gap-x-6">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className={`${LINK} ${TAP_ROW}`}>
                {link.label}
              </Link>
            ))}
            <a
              href={MAIN_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${LINK} ${TAP_ROW}`}
            >
              Smyrna Ready Mix Website
            </a>
          </span>
        </div>
      </div>

      {children}
    </footer>
  );
}

export default Footer;
