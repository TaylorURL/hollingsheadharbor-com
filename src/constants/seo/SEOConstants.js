import { SITE_ORIGIN } from '../companies/CompanyConstants';

export const SHARE_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;
export const LOGO_URL = `${SITE_ORIGIN}/logo.png`;

// Every mounted route, in sitemap order. vite.config.js writes the sitemap from
// this list, so a route missing here is missing from the sitemap.
export const SITE_ROUTES = [
  '/',
  '/about',
  '/equipment',
  '/careers',
  '/contact',
  '/privacy-policy',
  '/terms',
];

export const HOME_TITLE = 'Hollingshead Harbor | Marine Transportation';

export const HOME_DESCRIPTION =
  'Bulk dry cargo, vessel charter, and barge charter through 13 harbors in 6 states. ' +
  'The marine arm of Smyrna Ready Mix, family-owned since 1999.';
