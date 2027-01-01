import { BUSINESS_NAME } from '../../constants/companies/CompanyConstants';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import { breadcrumbGraph, businessGraph, pageGraph } from './StructuredDataUtility';

// Marks the tags that belong to one page, so the next page can replace them all.
export const PAGE_TAG = 'data-page-head';

const IMAGE_ALT = `${BUSINESS_NAME}: marine transportation and harbor services`;

const escapeText = (text) =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const named = (name, content) =>
  `<meta ${PAGE_TAG} name="${name}" content="${escapeText(content)}" />`;

const property = (name, content) =>
  `<meta ${PAGE_TAG} property="${name}" content="${escapeText(content)}" />`;

// An escaped < keeps text inside the data from closing the script early.
const jsonLd = (graph) =>
  `<script ${PAGE_TAG} type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`;

/* A page's whole head as HTML. The build writes it into the page's file and the browser writes
   it again on a route change, so both always agree. A page with no `canonical` has no address
   of its own, as with the not found page. */
export function headMarkup({ title, description, canonical, openGraph, breadcrumb, noindex }) {
  const image = openGraph?.image ?? SHARE_IMAGE;
  return [
    `<title ${PAGE_TAG}>${escapeText(title)}</title>`,
    named('description', description),
    named('robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
    canonical && `<link ${PAGE_TAG} rel="canonical" href="${escapeText(canonical)}" />`,

    property('og:type', openGraph?.type ?? 'website'),
    property('og:site_name', BUSINESS_NAME),
    property('og:locale', 'en_US'),
    property('og:title', title),
    property('og:description', description),
    canonical && property('og:url', canonical),
    property('og:image', image),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', IMAGE_ALT),

    named('twitter:card', 'summary_large_image'),
    named('twitter:title', title),
    named('twitter:description', description),
    named('twitter:image', image),
    named('twitter:image:alt', IMAGE_ALT),

    jsonLd(businessGraph()),
    canonical && jsonLd(pageGraph({ canonical, title, description, image })),
    breadcrumb && jsonLd(breadcrumbGraph(breadcrumb)),
  ]
    .filter(Boolean)
    .join('\n    ');
}
