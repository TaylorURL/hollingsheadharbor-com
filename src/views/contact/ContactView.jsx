import Breadcrumbs from '../../components/navigation/Breadcrumbs';
import SEO from '../../components/seo/SEO';
import { OFFICES, SITE_ORIGIN } from '../../constants/companies/CompanyConstants';
import { SHARE_IMAGE } from '../../constants/seo/SEOConstants';
import ReasonList from './parts/ReasonList';
import OfficeAddress from './parts/OfficeAddress';
import PhoneAndEmail from './parts/PhoneAndEmail';

function ContactView() {
  return (
    <div className="pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          title: 'Contact Hollingshead Harbor | Call or Email Us',
          description:
            'Phone, email, and addresses for the Murfreesboro and San Leon offices. Call with your route and tonnage and we will get you to the right person.',
          canonical: `${SITE_ORIGIN}/contact`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          breadcrumb: [{ name: 'Contact Us', path: '/contact' }],
        }}
      />
      <Breadcrumbs trail={[{ name: 'Contact Us', path: '/contact' }]} />
      <section id="reach-us" className="container-page pb-14 md:pb-20">
        <div className="md:grid md:grid-cols-[1fr_auto] md:gap-x-10 xl:grid-cols-[1fr_auto_auto] xl:gap-x-20">
          <div>
            <h1 className="page-title lg:pt-3">Contact us</h1>
            <p className="section-lead mb-4 mt-3 md:mb-5">One number reaches both offices.</p>
            <PhoneAndEmail />
          </div>
          <div className="mt-4 flex justify-between gap-x-3 border-t border-line pt-5 md:order-last md:col-span-2 md:mt-8 md:justify-start md:gap-x-20 xl:order-none xl:col-span-1 xl:mt-3 xl:block xl:space-y-4 xl:border-l xl:border-t-0 xl:pl-10 xl:pt-0">
            {OFFICES.map((office) => (
              <OfficeAddress key={office.id} office={office} />
            ))}
          </div>
          <img
            src="/barge-loading.webp"
            srcSet="/barge-loading-400.webp 400w, /barge-loading.webp 660w"
            sizes="(min-width: 768px) 288px, 1px"
            alt="A worker in a hard hat and SRM Concrete vest beside an open barge of pale powdered cargo on calm water"
            width="660"
            height="630"
            loading="lazy"
            decoding="async"
            className="hidden h-auto w-72 rounded-md md:block lg:mt-3"
          />
        </div>
        <ReasonList />
      </section>
    </div>
  );
}

export default ContactView;
