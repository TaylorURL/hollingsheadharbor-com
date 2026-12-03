import { Link } from 'react-router-dom';
import SectionBadge from '../../components/page-bands/SectionBadge';
import Icon from '../../components/icons/Icon';
import SEO from '../../components/seo/SEO';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import { SITE_ORIGIN } from '../../constants/companies/CompanyConstants';

function NotFoundView() {
  return (
    <section className="page-enter relative flex min-h-dvh items-center overflow-hidden bg-hull-deep pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          title: 'Page Not Found | Hollingshead Harbor',
          description:
            'That page is not on this site. Head back to the home page for marine transportation and harbor services, or call the office and we will point the way.',
          canonical: `${SITE_ORIGIN}/`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          noindex: true,
        }}
      />

      <div className="container-page relative text-center text-white">
        <SectionBadge color="light">Off course</SectionBadge>
        <h1 className="mt-5 font-display text-6xl font-bold text-white md:text-7xl">404</h1>
        <p className="mx-auto mt-4 max-w-xl text-lead text-white/75">
          That page does not exist. Head back to the home page, or call us and we will point you the
          right way.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-primary group px-8">
            Back to Home
            <Icon
              name="arrow-right"
              className="h-4 w-4 transition-transform duration-base ease-out group-hover:translate-x-0.5"
            />
          </Link>
          <Link to="/contact" className="btn-ghost-dark px-8">
            <Icon name="phone" className="h-4 w-4" />
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundView;
