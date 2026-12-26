import { useCallback, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from '../icons/Icon';
import HarborMenu, { HomeHarborMenu } from '../navigation/HarborMenu';
import LogoLink from '../navigation/LogoLink';
import MenuButton from '../navigation/MenuButton';
import useDismiss from '../../hooks/navigation/useDismiss';
import usePhoneMenu from '../../hooks/navigation/usePhoneMenu';
import useMediaQuery from '../../hooks/layout/useMediaQuery';
import HARBORS from '../../constants/harbors/HarborConstants.json';
import {
  APPLICATION_PATH,
  CAREERS_PATH,
  HEADER_NAV,
} from '../../constants/navigation/NavigationConstants';
import {
  MAIN_WEBSITE_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  SOCIAL_LINKS,
} from '../../constants/companies/CompanyConstants';

const PHONE_MENU_ID = 'phone-menu';
const HARBOR_PANEL_ID = 'harbor-panel';

// The red bar lies on the header's own bottom edge, under the current item.
const itemClasses = (isCurrent) =>
  `pressable relative flex h-full items-center gap-1.5 whitespace-nowrap text-base font-semibold text-accent after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] ${
    isCurrent ? 'after:bg-red-600' : 'after:bg-transparent hover:after:bg-navy-200'
  }`;

function OutsideLinks() {
  return (
    <div className="mt-4 flex items-center justify-between gap-4">
      <a
        href={MAIN_WEBSITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link flex min-h-control items-center"
      >
        Smyrna Ready Mix Website
      </a>
      <div className="-mr-2.5 flex">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="pressable flex h-11 w-11 items-center justify-center text-accent"
          >
            <Icon name={link.icon} className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  );
}

function PhoneMenu({ isOpen, isHome, homeHarbor, onClose }) {
  return (
    <div
      id={PHONE_MENU_ID}
      className={`fixed inset-x-0 bottom-[var(--rail-offset)] top-[var(--header-offset)] overflow-y-auto overscroll-contain bg-surface transition-opacity duration-base md:top-[var(--header-offset-wide)] lg:hidden ${
        isOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <nav aria-label="Phone Menu" className="container-page pb-6">
        <ul className="grid grid-cols-2 gap-x-6">
          {HEADER_NAV.map((link) => (
            <li key={link.to} className="border-b border-line">
              <NavLink
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `pressable flex min-h-14 items-center font-display text-xl font-bold ${
                    isActive ? 'text-accent-contrast' : 'text-accent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <h2
          aria-current={isHome ? 'page' : undefined}
          className={`pb-3 pt-5 font-display text-xl font-bold ${isHome ? 'text-accent-contrast' : 'text-accent'}`}
        >
          {HARBORS.length} Harbors
        </h2>
        {isOpen && (isHome ? <HomeHarborMenu selectedName={homeHarbor} /> : <HarborMenu />)}
        <OutsideLinks />
      </nav>
    </div>
  );
}

function Header({ onMenuChange, homeHarbor }) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const { isOpen, setIsOpen, buttonRef } = usePhoneMenu(onMenuChange);
  const headerRef = useRef(null);
  const harborsRef = useRef(null);
  const isWide = useMediaQuery('(min-width: 1024px)');
  const { pathname, key } = useLocation();
  const isHome = pathname === '/';

  // Closed during render, not in an effect, so a menu never shows open on the new page.
  const [menuKey, setMenuKey] = useState(key);
  if (menuKey !== key) {
    setMenuKey(key);
    setIsPanelOpen(false);
    setIsOpen(false);
  }

  const dismiss = useCallback((returnFocus) => {
    if (returnFocus) harborsRef.current?.focus();
    setIsPanelOpen(false);
  }, []);
  useDismiss(headerRef, isPanelOpen, dismiss);

  return (
    <header ref={headerRef} className="site-header border-b border-line-strong bg-surface">
      <div className="container-page flex h-[calc(var(--header-height)-1px)] items-center justify-between gap-4 md:h-[calc(var(--header-height-wide)-1px)] xl:gap-10">
        <LogoLink />

        <nav aria-label="Primary" className="ml-auto hidden h-full lg:block">
          <ul className="flex h-full items-stretch gap-4 xl:gap-8">
            <li>
              {isHome ? (
                <Link to="/" aria-current="page" className={itemClasses(true)}>
                  {HARBORS.length} Harbors
                </Link>
              ) : (
                <button
                  ref={harborsRef}
                  type="button"
                  aria-expanded={isPanelOpen}
                  aria-controls={HARBOR_PANEL_ID}
                  onClick={() => setIsPanelOpen((open) => !open)}
                  className={itemClasses(isPanelOpen)}
                >
                  {HARBORS.length} Harbors
                  <Icon
                    name="chevron-down"
                    className={`h-4 w-4 transition-transform duration-base ease-out ${isPanelOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              )}
            </li>
            {HEADER_NAV.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => itemClasses(isActive && !isPanelOpen)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to={pathname === CAREERS_PATH ? APPLICATION_PATH : CAREERS_PATH}
            className="btn-primary whitespace-nowrap px-3 xl:px-4"
          >
            Apply for a Job
          </Link>
          <a
            href={`tel:${PHONE_NUMBER}`}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className="btn-outline px-3 xl:px-4"
          >
            <Icon name="phone" className="h-4 w-4" />
            <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
            <span className="xl:hidden">Call</span>
          </a>
        </div>

        <MenuButton
          ref={buttonRef}
          isOpen={isOpen}
          controls={PHONE_MENU_ID}
          onToggle={() => setIsOpen((open) => !open)}
        />
      </div>

      <div
        id={HARBOR_PANEL_ID}
        className={`absolute inset-x-0 top-full mt-px hidden h-[31rem] xl:h-[28rem] max-h-[calc(100dvh-var(--header-offset-wide))] overflow-y-auto border-b border-line-strong bg-surface shadow-menu transition-opacity duration-fast lg:block ${
          isPanelOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {isPanelOpen && isWide && <HarborMenu isWide />}
      </div>

      <PhoneMenu
        isOpen={isOpen}
        isHome={isHome}
        homeHarbor={homeHarbor}
        onClose={() => setIsOpen(false)}
      />
    </header>
  );
}

export default Header;
