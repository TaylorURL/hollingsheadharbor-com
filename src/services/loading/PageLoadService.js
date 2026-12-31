import HomeView from '../../views/home/HomeView';
import { lazyPage } from './LazyPageService';

export { HomeView };

/* Home is in the main bundle because most visits start there. Every other page is its own
   chunk, which keeps the careers form, by far the largest piece, off the rest. */
export const AboutView = lazyPage(() => import('../../views/about/AboutView'));
export const EquipmentView = lazyPage(() => import('../../views/equipment/EquipmentView'));
export const CareersView = lazyPage(() => import('../../views/careers/CareersView'));
export const ContactView = lazyPage(() => import('../../views/contact/ContactView'));
export const PrivacyPolicyView = lazyPage(() => import('../../views/legal/PrivacyPolicyView'));
export const TermsView = lazyPage(() => import('../../views/legal/TermsView'));
export const NotFoundView = lazyPage(() => import('../../views/errors/NotFoundView'));

const PAGES = {
  '/': HomeView,
  '/about': AboutView,
  '/equipment': EquipmentView,
  '/careers': CareersView,
  '/contact': ContactView,
  '/privacy-policy': PrivacyPolicyView,
  '/terms': TermsView,
};

/* Settles once the page at `pathname` can render, or at once if it can't be loaded ahead. */
export async function loadPage(pathname) {
  const page = PAGES[pathname.replace(/\/$/, '') || '/'] ?? NotFoundView;
  try {
    await page.load?.();
  } catch {
    // Rendering asks for the page again and shows the error if it fails twice.
  }
}
