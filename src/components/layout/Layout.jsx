import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import SplitRail from '@taylorurl/split-rail';
import MobileRail from './MobileRail';
import { MAIN_CONTENT_ID } from '../../constants/navigation/NavigationConstants';

/* Pages get the two setters from useOutletContext: one puts the phone rail away, the other
   says which harbor the home page's chart shows. */
function Layout() {
  const [isRailHidden, setIsRailHidden] = useState(false);
  const [homeHarbor, setHomeHarbor] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href={`#${MAIN_CONTENT_ID}`}
        className="pressable sr-only hover:bg-accent-strong focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-modal focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-ink-on-accent"
      >
        Skip to Main Content
      </a>
      <Header onMenuChange={setIsMenuOpen} homeHarbor={homeHarbor} />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-grow focus:outline-none">
        <Outlet context={{ setIsRailHidden, setHomeHarbor }} />
      </main>
      <BackToTop />
      <Footer>
        <SplitRail version={__BUILD_VERSION__} />
      </Footer>
      {/* The open phone menu ends above the rail, so the rail shows whenever the menu does. */}
      <MobileRail isHidden={isRailHidden && !isMenuOpen} />
    </div>
  );
}

export default Layout;
