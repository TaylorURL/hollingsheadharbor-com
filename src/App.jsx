import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/routing/ScrollToTop';
import RouteFallback from './components/routing/RouteFallback';
import { withBuildRefresh } from './utils/loading/ChunkRecoveryUtility';

/**
 * Each route carries its own chunk, so a visitor reading the home page never
 * downloads the employment application behind /careers, which is by a wide
 * margin the largest component in the project.
 *
 * Every loader goes through withBuildRefresh: the filenames carry a content
 * hash, and a tab open across a deploy would otherwise render an error screen
 * over a chunk that has simply been renamed.
 */
const HomeView = lazy(withBuildRefresh(() => import('./views/home/HomeView')));
const AboutView = lazy(withBuildRefresh(() => import('./views/about/AboutView')));
const EquipmentView = lazy(withBuildRefresh(() => import('./views/equipment/EquipmentView')));
const CareersView = lazy(withBuildRefresh(() => import('./views/careers/CareersView')));
const ContactView = lazy(withBuildRefresh(() => import('./views/contact/ContactView')));
const PrivacyPolicyView = lazy(withBuildRefresh(() => import('./views/legal/PrivacyPolicyView')));
const TermsView = lazy(withBuildRefresh(() => import('./views/legal/TermsView')));
const NotFoundView = lazy(withBuildRefresh(() => import('./views/errors/NotFoundView')));

/**
 * A route's view, behind the placeholder that stands in for it.
 *
 * The boundary is keyed on the route, which is what makes the placeholder
 * appear at all. A navigation is a transition, and React holds a boundary that
 * is already on screen at its old content rather than replacing it with a
 * fallback, so one boundary shared across routes shows the page being left for
 * as long as the next chunk takes. A boundary keyed per route mounts fresh,
 * has no old content to hold, and renders its fallback.
 */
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
