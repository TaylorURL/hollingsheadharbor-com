import HomeView from './home/HomeView';
import { lazyPage } from '../utils/loading/PageLoadUtility';

export { HomeView };

/* Home is small and most visits start there, so it is part of the main bundle.
   One chunk for each other route keeps the careers form, by far the largest piece, off the other pages.
   lazyPage reloads a tab whose chunk names a deploy has replaced. */
export const AboutView = lazyPage(() => import('./about/AboutView'));
export const EquipmentView = lazyPage(() => import('./equipment/EquipmentView'));
export const CareersView = lazyPage(() => import('./careers/CareersView'));
export const ContactView = lazyPage(() => import('./contact/ContactView'));
export const PrivacyPolicyView = lazyPage(() => import('./legal/PrivacyPolicyView'));
export const TermsView = lazyPage(() => import('./legal/TermsView'));
export const NotFoundView = lazyPage(() => import('./errors/NotFoundView'));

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
