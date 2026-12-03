import { useEffect } from 'react';
import {
  SHARE_IMAGE,
  businessGraph,
  breadcrumbGraph,
  pageGraph,
} from '../../constants/seo/SEOConstants';
import { BUSINESS_NAME } from '../../constants/companies/CompanyConstants';

const MANAGED = 'data-seo';

// Reuses the tag if it exists, so route changes rewrite tags instead of adding copies.
function headTag(selector, tagName, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(tagName);
    for (const [name, value] of Object.entries(attributes)) {
      element.setAttribute(name, value);
    }
    element.setAttribute(MANAGED, '');
    document.head.appendChild(element);
  }
  return element;
}

function meta(name, content) {
  headTag(`meta[name="${name}"]`, 'meta', { name }).setAttribute('content', content);
}

function property(name, content) {
  headTag(`meta[property="${name}"]`, 'meta', { property: name }).setAttribute('content', content);
}

function jsonLd(id, data) {
  const element = headTag(`script[${MANAGED}-ld="${id}"]`, 'script', {
    type: 'application/ld+json',
    [`${MANAGED}-ld`]: id,
  });
  element.textContent = data ? JSON.stringify(data) : '';
}

/* Each page sets its own head: the router never reloads the document, so the head in
   index.html would describe the home page on every route. */
function SEO({ meta: routeMeta }) {
  const { title, description, canonical, openGraph, breadcrumb, noindex } = routeMeta;
  const ogType = openGraph?.type ?? 'website';
  const ogImage = openGraph?.image ?? SHARE_IMAGE;
  const trail = breadcrumb ? JSON.stringify(breadcrumb) : '';

  useEffect(() => {
    document.title = title;
    meta('description', description);
    meta('robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    headTag('link[rel="canonical"]', 'link', { rel: 'canonical' }).setAttribute('href', canonical);

    property('og:type', ogType);
    property('og:site_name', BUSINESS_NAME);
    property('og:locale', 'en_US');
    property('og:title', title);
    property('og:description', description);
    property('og:url', canonical);
    property('og:image', ogImage);
    property('og:image:width', '1200');
    property('og:image:height', '630');
    property('og:image:alt', `${BUSINESS_NAME}: marine transportation and harbor services`);

    meta('twitter:card', 'summary_large_image');
    meta('twitter:title', title);
    meta('twitter:description', description);
    meta('twitter:image', ogImage);
    meta('twitter:image:alt', `${BUSINESS_NAME}: marine transportation and harbor services`);

    jsonLd('page', pageGraph({ canonical, title, description, image: ogImage }));
    jsonLd('breadcrumb', trail ? breadcrumbGraph(JSON.parse(trail)) : null);
  }, [title, description, canonical, ogType, ogImage, noindex, trail]);

  useEffect(() => {
    jsonLd('business', businessGraph());
  }, []);

  // Read from the --chrome-tint token so the colour is set in one place, the CSS.
  useEffect(() => {
    const tint = getComputedStyle(document.documentElement)
      .getPropertyValue('--chrome-tint')
      .trim();
    if (tint) meta('theme-color', `rgb(${tint})`);
  }, []);

  return null;
}

export default SEO;
