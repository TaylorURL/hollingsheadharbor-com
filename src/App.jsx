import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/routing/ScrollToTop';
import RouteFallback from './components/routing/RouteFallback';
import {
  HomeView,
  AboutView,
  EquipmentView,
  CareersView,
  ContactView,
  PrivacyPolicyView,
  TermsView,
  NotFoundView,
} from './services/loading/PageLoadService';

/* Keyed per route so the fallback shows: during a navigation React keeps a shared
   boundary on the old page until the next chunk loads. */
function RouteView({ routeKey, children }) {
  return (
    <Suspense key={routeKey} fallback={<RouteFallback />}>
      {children}
    </Suspense>
  );
}

// Holds no router: the browser and the build each wrap it in their own.
function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <RouteView routeKey="home">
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
              <RouteView routeKey="careers">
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
    </>
  );
}

export default App;
