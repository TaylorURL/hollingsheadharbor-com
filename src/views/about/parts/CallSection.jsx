import { Link } from 'react-router-dom';
import Icon from '../../../components/icons/Icon';
import {
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
} from '../../../constants/companies/CompanyConstants';

function CallSection() {
  return (
    <section className="border-t border-line bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="section-title">Call or write about your cargo</h2>
          <p className="mt-4 text-prose text-ink-body">
            One number reaches Murfreesboro and San Leon.{' '}
            <Link
              to="/contact"
              className="text-link inline-flex min-h-control items-center md:min-h-0"
            >
              See Both Offices
            </Link>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={`tel:${PHONE_NUMBER}`} className="btn-secondary">
            <Icon name="phone" className="h-4 w-4" />
            Call {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline">
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default CallSection;
