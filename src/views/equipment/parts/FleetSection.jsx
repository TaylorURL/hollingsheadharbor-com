import { Link } from 'react-router-dom';
import Icon from '../../../components/icons/Icon';
import { PHONE_DISPLAY, PHONE_NUMBER } from '../../../constants/companies/CompanyConstants';

function FleetEntry({ item }) {
  const specs = Object.entries(item.specs ?? {});

  return (
    <article
      className={`grid gap-x-12 gap-y-6 border-b border-line py-8 ${
        item.image ? 'md:grid-cols-[18rem_1fr] lg:grid-cols-[24rem_1fr]' : ''
      }`}
    >
      {item.image && (
        <img
          src={item.image}
          srcSet={item.srcset}
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 288px, 92vw"
          alt={`${item.name}, part of the Hollingshead Harbor fleet`}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-md"
        />
      )}
      <div className={item.image ? '' : 'grid gap-x-12 gap-y-6 lg:grid-cols-2'}>
        <div>
          <h3 className="font-display text-xl font-bold text-ink md:text-2xl">{item.name}</h3>
          {item.category && <p className="mt-1 text-base text-ink-muted">{item.category}</p>}
          {item.description && (
            <p className="mt-3 max-w-measure text-prose text-ink-body">{item.description}</p>
          )}
        </div>
        {specs.length > 0 && (
          <dl className={`border-t border-line-strong ${item.image ? 'mt-6' : 'self-start'}`}>
            {specs.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-2 items-baseline gap-4 border-b border-line py-2.5 last:border-b-0"
              >
                <dt className="text-base text-ink-muted">{label}</dt>
                <dd className="figure-tabular min-w-0 text-base font-semibold text-ink [overflow-wrap:anywhere]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}

function FleetSection({ equipment }) {
  return (
    <section className="border-t border-line py-14 md:py-20">
      <div className="container-page">
        <h2 className="section-title">What we run</h2>
        <p className="section-lead mt-4 max-w-measure">
          Dimensions, horsepower, and capacity for each vessel and barge in the fleet.
        </p>
        <div className="mt-8 border-t border-line-strong">
          {equipment.map((item) => (
            <FleetEntry key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <a href={`tel:${PHONE_NUMBER}`} className="btn-secondary">
            <Icon name="phone" className="h-4 w-4" />
            Call {PHONE_DISPLAY}
          </a>
          <p className="text-prose text-ink-body">
            Call with your route and tonnage to ask what is available, or{' '}
            <Link to="/contact" className="text-link">
              email the office
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export default FleetSection;
