// The footer renders this list; the header takes its pages from it.
export const SITE_NAV = [
  { to: '/', label: 'Home' },
  {
    to: '/about',
    label: 'About Us',
  },
  { to: '/equipment', label: 'Equipment' },
  {
    to: '/careers',
    label: 'Careers',
  },
  {
    to: '/contact',
    label: 'Contact Us',
  },
];

// The skip link, the route-change focus move, and the <main> element itself
// all name this id, so it lives beside the nav rather than inside a component.
export const MAIN_CONTENT_ID = 'main-content';

export const CAREERS_PATH = '/careers';
export const APPLICATION_PATH = `${CAREERS_PATH}#application`;

// The header's own order: the work first, then the company.
export const HEADER_NAV = ['/equipment', '/careers', '/about', '/contact'].map((path) =>
  SITE_NAV.find((link) => link.to === path)
);
