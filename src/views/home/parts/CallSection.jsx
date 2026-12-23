import { Link } from 'react-router-dom';
import Icon from '../../../components/icons/Icon';
import {
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
} from '../../../constants/companies/CompanyConstants';
import { QUOTE_DETAILS } from '../../../constants/quotes/QuoteConstants';

function CallSection() {
  return (
    <section className="bg-surface py-14 md:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <img
          src="/marine-operations-660.webp"
          srcSet="/marine-operations-400.webp 400w, /marine-operations-660.webp 660w"
          sizes="(min-width: 1280px) 550px, (min-width: 1024px) 44vw, 92vw"
          alt="A green material handler on a river bulkhead reaching into an open barge of aggregate"
          width="660"
          height="630"
          loading="lazy"
          decoding="async"
          className="order-last w-full max-w-[660px] rounded-md lg:order-none"
        />
        <div>
          <h2 className="section-title">Have four things ready when you call</h2>
          <p className="section-lead mt-4">Those four decide the routing and the equipment.</p>
          <dl className="mt-6 border-t border-line-strong">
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
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${PHONE_NUMBER}`} className="btn-secondary">
              <Icon name="phone" className="h-4 w-4" />
              Call {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline">
              Email Us
            </a>
          </div>
          <p className="mt-4 text-prose text-ink-muted">
            One number reaches Murfreesboro and San Leon.{' '}
            <Link
              to="/contact"
              className="text-link inline-flex min-h-control items-center md:min-h-0"
            >
              See Both Offices
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default CallSection;
