import { Link, useLocation } from 'react-router-dom';
import Icon from '../icons/Icon';
import { PHONE_DISPLAY, PHONE_NUMBER } from '../../constants/companies/CompanyConstants';
import { APPLICATION_PATH, CAREERS_PATH } from '../../constants/navigation/NavigationConstants';

/* The rail is fixed, so the spacer keeps the end of the page out from under it.
   Both use --rail-offset; change the height there. */
function MobileRail({ isHidden }) {
  const isCareers = useLocation().pathname === CAREERS_PATH;
  return (
    <>
      <div className="h-[var(--rail-offset)] lg:hidden" aria-hidden="true" />
      <div
        className={`fixed inset-x-0 bottom-0 z-sticky border-t border-line-strong bg-surface pb-[env(safe-area-inset-bottom,0px)] transition-[transform,visibility] duration-base ease-out motion-reduce:transition-none lg:hidden ${
          isHidden ? 'invisible translate-y-full' : ''
        }`}
      >
        <div className="flex items-stretch gap-2 px-3 py-2">
          <Link
            to={isCareers ? APPLICATION_PATH : CAREERS_PATH}
            className="btn-primary flex-1 whitespace-nowrap px-2 text-label"
          >
            Apply for a Job
          </Link>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="btn-outline shrink-0 whitespace-nowrap px-2 text-label"
          >
            <Icon name="phone" className="hidden h-4 w-4 shrink-0 min-[420px]:block" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </>
  );
}

export default MobileRail;
