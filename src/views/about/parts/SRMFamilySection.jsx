import { Link } from 'react-router-dom';

const SRM_COMPANIES = [
  { name: 'SRM Concrete', work: 'Concrete operations' },
  { name: 'SRM Cement', work: 'Cement production' },
  { name: 'SRM Harbor', work: 'Marine transportation', isHollingsheadHarbor: true },
  { name: 'SRM Blocks', work: 'Block manufacturing' },
  { name: 'HMC', work: 'Hollingshead Mixer Co.' },
  { name: 'Hollingshead Aviation', work: 'Aviation services' },
];

function SRMFamilySection() {
  return (
    <section id="srm-family" className="bg-surface py-14 md:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="section-title">The SRM family</h2>
          <p className="section-lead mt-4 max-w-measure">
            Founded by the Hollingshead family in 1999, our companies work together to deliver
            concrete, materials, and the transportation that keeps both moving.
          </p>
          <Link to="/careers" className="text-link mt-3 inline-flex min-h-control items-center">
            Join the Crew
          </Link>
        </div>
        <ul className="border-t border-line-strong">
          {SRM_COMPANIES.map((company) => (
            <li
              key={company.name}
              className="grid gap-x-4 border-b border-line py-3.5 sm:grid-cols-[15rem_1fr] sm:items-baseline"
            >
              <span className="font-display text-lg font-bold text-ink md:text-xl">
                {company.name}
                {company.isHollingsheadHarbor && (
                  <span className="flex items-center gap-2 font-sans text-prose font-semibold text-accent">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-red-600" aria-hidden="true" />
                    This is Hollingshead Harbor
                  </span>
                )}
              </span>
              <span className="text-prose text-ink-body">{company.work}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default SRMFamilySection;
