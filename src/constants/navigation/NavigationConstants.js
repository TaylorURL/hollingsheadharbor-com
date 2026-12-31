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

// The skip link, the focus move on a route change and the <main> element share this id.
export const MAIN_CONTENT_ID = 'main-content';

export const CAREERS_PATH = '/careers';
export const APPLICATION_PATH = `${CAREERS_PATH}#application`;

// The header's own order: the work first, then the company.
export const HEADER_NAV = ['/equipment', '/careers', '/about', '/contact'].map((path) =>
  SITE_NAV.find((link) => link.to === path)
);
