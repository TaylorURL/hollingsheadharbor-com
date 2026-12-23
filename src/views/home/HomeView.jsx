import SEO from '../../components/seo/SEO';
import { HOME_DESCRIPTION, HOME_TITLE, SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import { SITE_ORIGIN } from '../../constants/companies/CompanyConstants';
import ChartSection from './parts/ChartSection';
import ServicesSection from './parts/ServicesSection';
import CallSection from './parts/CallSection';
import HiringSection from './parts/HiringSection';

function HomeView() {
  return (
    <>
      <SEO
        meta={{
          title: HOME_TITLE,
          description: HOME_DESCRIPTION,
          canonical: `${SITE_ORIGIN}/`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
        }}
      />
      <ChartSection />
      <ServicesSection />
      <CallSection />
      <HiringSection />
    </>
  );
}

export default HomeView;
