import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from '../icons/Icon';
import useScrolledPast from '../../hooks/scroll/useScrolledPast';
import {
  APPLICATION_PATH,
  CAREERS_PATH,
  SITE_NAV,
} from '../../constants/navigation/NavigationConstants';
import {
  MAIN_WEBSITE_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  SOCIAL_LINKS,
} from '../../constants/companies/CompanyConstants';

const MOBILE_MENU_ID = 'mobile-menu';
const DESKTOP_QUERY = '(min-width: 1024px)';

// The logo is the Home link on a wide screen; the phone menu and footer still list Home.
const DESKTOP_NAV = SITE_NAV.filter((link) => link.to !== '/');

const panelId = (link) => `nav-panel-${link.to.slice(1)}`;

function desktopLinkClasses({ isActive }) {
  return `pressable flex min-h-control items-center text-base font-semibold text-accent decoration-2 underline-offset-[10px] hover:underline hover:decoration-accent/30 ${
    isActive ? 'underline decoration-red-600 hover:decoration-red-600' : ''
  }`;
}

/* The label goes to the page and the chevron opens its sections. A mouse also opens them by
   pointing; a click right after pointing must not close what the pointing opened. */
function DesktopNavItem({ link, opened, onOpen, onClose }) {
  if (!link.sections) {
    return (
      <li>
        <NavLink to={link.to} className={desktopLinkClasses}>
          {link.label}
        </NavLink>
      </li>
    );
  }

  const isOpen = opened?.to === link.to;
  return (
    <li
      className="relative"
      onPointerEnter={(event) => event.pointerType === 'mouse' && onOpen(link.to, 'pointer')}
      onPointerLeave={(event) =>
        event.pointerType === 'mouse' && opened?.by === 'pointer' && onClose()
      }
    >
      <div className="flex items-center">
        <NavLink to={link.to} className={desktopLinkClasses} onClick={onClose}>
          {link.label}
        </NavLink>
        <button
          type="button"
          aria-label={`${link.label} Sections`}
          aria-expanded={isOpen}
          aria-controls={panelId(link)}
          onClick={() => (isOpen && opened.by === 'click' ? onClose() : onOpen(link.to, 'click'))}
          className="pressable -mr-2 flex h-11 w-7 items-center justify-center text-accent"
        >
          <Icon
            name="chevron-down"
            className={`h-4 w-4 transition-transform duration-base ease-out ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>
      <div
        id={panelId(link)}
        className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2 transition-opacity duration-fast ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="rounded-md border border-line bg-surface p-2 shadow-menu">
          {link.sections.map((section) => (
            <li key={section.id}>
              <Link
                to={`${link.to}#${section.id}`}
                onClick={onClose}
                className="pressable block rounded-sm px-3 py-2.5 hover:bg-surface-accent"
              >
                <span className="block text-base font-semibold text-accent">{section.label}</span>
                <span className="block text-caption text-ink-muted">{section.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileNavItem({ link, isExpanded, onToggle, onClose }) {
  const sectionsId = `mobile-sections-${link.to.slice(1)}`;
  return (
    <li className="border-b border-line">
      <div className="flex items-stretch">
        <NavLink
          to={link.to}
          onClick={onClose}
          className={({ isActive }) =>
            `pressable flex min-h-14 flex-1 items-center font-display text-xl font-bold ${
              isActive ? 'text-accent-contrast' : 'text-accent'
            }`
          }
        >
          {link.label}
        </NavLink>
        {link.sections && (
          <button
            type="button"
            aria-label={`${link.label} Sections`}
            aria-expanded={isExpanded}
            aria-controls={sectionsId}
            onClick={onToggle}
            className="pressable -mr-3 flex w-14 items-center justify-center text-accent"
          >
            <Icon
              name="chevron-down"
              className={`h-5 w-5 transition-transform duration-base ease-out ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}
      </div>
      {link.sections && (
        <ul id={sectionsId} hidden={!isExpanded} className="pb-3">
          {link.sections.map((section) => (
            <li key={section.id}>
              <Link
                to={`${link.to}#${section.id}`}
                onClick={onClose}
                className="pressable flex min-h-control items-center text-base text-ink-body"
              >
                {section.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

// Stops above the phone rail, so Apply and Call stay in reach while the menu is open.
function MobileMenu({ isOpen, onClose }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div
      id={MOBILE_MENU_ID}
      className={`fixed inset-x-0 bottom-[var(--rail-offset)] top-[var(--header-offset)] overflow-y-auto overscroll-contain bg-surface transition-opacity duration-base lg:hidden ${
        isOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <nav aria-label="Phone Menu" className="container-page pb-8 pt-2">
        <ul>
          {SITE_NAV.map((link) => (
            <MobileNavItem
              key={link.to}
              link={link}
              isExpanded={expanded === link.to}
              onToggle={() => setExpanded((open) => (open === link.to ? null : link.to))}
              onClose={onClose}
            />
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between gap-4">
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
      </nav>
    </div>
  );
}

function MenuButton({ isOpen, onToggle, ref }) {
  const bar = 'absolute left-0 h-0.5 w-6 bg-current transition duration-base ease-out';
  return (
    <button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
      aria-expanded={isOpen}
      aria-controls={MOBILE_MENU_ID}
      className="pressable -mr-2.5 flex h-11 w-11 items-center justify-center text-accent lg:hidden"
    >
      <span className="relative block h-4 w-6" aria-hidden="true">
        <span className={`${bar} top-0 ${isOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
        <span className={`${bar} top-[7px] ${isOpen ? 'opacity-0' : ''}`} />
        <span className={`${bar} top-[14px] ${isOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
      </span>
    </button>
  );
}

function Header({ onMenuChange }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState(null);
  const isScrolled = useScrolledPast(8);
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const { pathname, key } = useLocation();
  const isCareers = pathname === CAREERS_PATH;

  // Close menus on a navigation during render, not in an effect, so they never show
  // open on the new page for a frame. The key also changes for a link to a section of
  // the same page, which the path does not.
  const [menuKey, setMenuKey] = useState(key);
  if (menuKey !== key) {
    setMenuKey(key);
    setOpenPanel(null);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!openPanel) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      // Focus inside the panel would be lost with it, so it goes back to the chevron.
      const panel = document.getElementById(panelId(openPanel));
      if (panel?.contains(document.activeElement))
        panel.parentElement.querySelector('button').focus();
      setOpenPanel(null);
    };
    const onOutside = (event) => {
      if (!navRef.current?.contains(event.target)) setOpenPanel(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [openPanel]);

  // The page behind the phone menu stays where it was, and turning to a wide screen
  // closes the menu so the page is not left locked with no button to free it.
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const root = document.documentElement;
    const wide = window.matchMedia(DESKTOP_QUERY);
    const close = () => setIsMenuOpen(false);
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      menuButtonRef.current?.focus();
      close();
    };
    root.style.overflow = 'hidden';
    onMenuChange(true);
    wide.addEventListener('change', close);
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      onMenuChange(false);
      wide.removeEventListener('change', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen, onMenuChange]);

  return (
    <header
      className={`site-header border-b bg-surface transition-colors duration-base ${
        isScrolled || isMenuOpen ? 'border-line-strong' : 'border-line'
      }`}
    >
      <div className="container-page flex h-[calc(var(--header-height)-1px)] items-center justify-between gap-6 md:h-[calc(var(--header-height-wide)-1px)]">
        <Link to="/" className="pressable shrink-0" aria-label="Hollingshead Harbor Home">
          <img
            src="/logo.png"
            srcSet="/logo-380.png 380w, /logo.png 760w"
            sizes="190px"
            alt="Hollingshead Harbor"
            width="760"
            height="200"
            className="h-11 w-auto md:h-[50px]"
          />
        </Link>

        <nav ref={navRef} className="ml-auto hidden lg:block" aria-label="Primary">
          <ul className="flex items-center gap-4 xl:gap-8">
            {DESKTOP_NAV.map((link) => (
              <DesktopNavItem
                key={link.to}
                link={link}
                opened={openPanel}
                onOpen={(to, by) => setOpenPanel({ to, by })}
                onClose={() => setOpenPanel(null)}
              />
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          <Link to={isCareers ? APPLICATION_PATH : CAREERS_PATH} className="btn-primary px-4">
            Apply for a Job
          </Link>
          <a
            href={`tel:${PHONE_NUMBER}`}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className="btn-outline px-4"
          >
            <Icon name="phone" className="h-4 w-4" />
            <span>
              Call<span className="hidden xl:inline"> {PHONE_DISPLAY}</span>
            </span>
          </a>
        </div>

        <MenuButton
          ref={menuButtonRef}
          isOpen={isMenuOpen}
          onToggle={() => setIsMenuOpen((open) => !open)}
        />
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}

export default Header;
