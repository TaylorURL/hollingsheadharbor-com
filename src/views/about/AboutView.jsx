import Breadcrumbs from '../../components/navigation/Breadcrumbs';
import SEO from '../../components/seo/SEO';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import { SITE_ORIGIN } from '../../constants/companies/CompanyConstants';
import BeginningSection from './parts/BeginningSection';
import WhatWeDoSection from './parts/WhatWeDoSection';
import CoreValuesSection from './parts/CoreValuesSection';
import SRMFamilySection from './parts/SRMFamilySection';
import CallSection from './parts/CallSection';

function AboutView() {
  return (
    <div className="pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          title: 'About Hollingshead Harbor | The Marine Arm of SRM',
          description:
            'How a backyard ready-mix plant became a national producer, and where the harbors, crews, and barges of Hollingshead Harbor sit inside the SRM family.',
          canonical: `${SITE_ORIGIN}/about`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          breadcrumb: [{ name: 'About Us', path: '/about' }],
        }}
      />
      <Breadcrumbs trail={[{ name: 'About Us', path: '/about' }]} />
      <div className="container-page">
        <h1 className="page-title lg:pt-3">About Hollingshead Harbor</h1>
        <p className="section-lead mt-3">
          Hollingshead Harbor is the harbor and shipping arm of the SRM family.
        </p>
      </div>
      <BeginningSection />
      <WhatWeDoSection />
      <CoreValuesSection />
      <SRMFamilySection />
      <CallSection />
    </div>
  );
}

export default AboutView;
