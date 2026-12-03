import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/routing/ScrollToTop';
import RouteFallback from './components/routing/RouteFallback';
import { withBuildRefresh } from './utils/loading/ChunkRecoveryUtility';

/* One chunk per route keeps the careers form, by far the largest piece, off the other pages.
   withBuildRefresh reloads a tab whose chunk names a deploy has replaced. */
const HomeView = lazy(withBuildRefresh(() => import('./views/home/HomeView')));
const AboutView = lazy(withBuildRefresh(() => import('./views/about/AboutView')));
const EquipmentView = lazy(withBuildRefresh(() => import('./views/equipment/EquipmentView')));
const CareersView = lazy(withBuildRefresh(() => import('./views/careers/CareersView')));
const ContactView = lazy(withBuildRefresh(() => import('./views/contact/ContactView')));
const PrivacyPolicyView = lazy(withBuildRefresh(() => import('./views/legal/PrivacyPolicyView')));
const TermsView = lazy(withBuildRefresh(() => import('./views/legal/TermsView')));
const NotFoundView = lazy(withBuildRefresh(() => import('./views/errors/NotFoundView')));

/* Keyed per route so the fallback shows: during a navigation React keeps a shared
   boundary on the old page until the next chunk loads. */
function RouteView({ routeKey, withCta = false, children }) {
  return (
    <Suspense key={routeKey} fallback={<RouteFallback withCta={withCta} />}>
      {children}
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <RouteView routeKey="home" withCta>
                <HomeView />
              </RouteView>
            }
          />
          <Route
            path="about"
            element={
              <RouteView routeKey="about">
                <AboutView />
              </RouteView>
            }
          />
          <Route
            path="equipment"
            element={
              <RouteView routeKey="equipment">
                <EquipmentView />
              </RouteView>
            }
          />
          <Route
            path="careers"
            element={
              <RouteView routeKey="careers" withCta>
                <CareersView />
              </RouteView>
            }
          />
          <Route
            path="contact"
            element={
              <RouteView routeKey="contact">
                <ContactView />
              </RouteView>
            }
          />
          <Route
            path="privacy-policy"
            element={
              <RouteView routeKey="privacy-policy">
                <PrivacyPolicyView />
              </RouteView>
            }
          />
          <Route
            path="terms"
            element={
              <RouteView routeKey="terms">
                <TermsView />
              </RouteView>
            }
          />
          <Route
            path="*"
            element={
              <RouteView routeKey="not-found">
                <NotFoundView />
              </RouteView>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
