import { Link } from 'react-router-dom';
import Icon from '../../../components/icons/Icon';
import Breadcrumbs from '../../../components/navigation/Breadcrumbs';
import SEO from '../../../components/seo/SEO';
import { SHARE_IMAGE } from '../../../constants/seo/SEOConstants';
import {
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  SITE_ORIGIN,
} from '../../../constants/companies/CompanyConstants';

const formatDate = (day) =>
  new Date(`${day}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

function SectionList({ sections }) {
  return (
    <nav
      aria-label="On This Page"
      className="hidden lg:sticky lg:top-[calc(var(--header-offset-wide)+2rem)] lg:block lg:self-start"
    >
      <p className="text-base font-semibold text-ink">On This Page</p>
      <ul className="mt-3">
        {sections.map((section) => (
          <li key={section.id}>
            <Link
              to={`#${section.id}`}
              className="pressable flex min-h-control items-center border-l-2 border-line py-1.5 pl-4 text-base leading-snug text-ink-body hover:border-accent hover:text-accent"
            >
              {section.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function BulletList({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-ink-subtle">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function LegalSection({ id, title, children }) {
  return (
    <section
      id={id}
      className="mt-9 scroll-mt-6 border-t border-line pt-8 focus:outline-none md:mt-10 md:pt-9"
    >
      <h2 className="font-display text-2xl font-bold leading-tight text-ink md:text-[1.75rem]">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

/* `sections` are { id, title, paragraphs, emphasizeIndex, bullets, closing }, and `questions`
   is the last one, { id, title, text }, which carries the phone and email. */
function LegalPage({
  title,
  lead,
  name,
  path,
  seo,
  lastUpdated,
  intro,
  points,
  sections,
  questions,
}) {
  const trail = [{ name, path }];
  return (
    <div className="pt-[var(--header-offset)] md:pt-[var(--header-offset-wide)]">
      <SEO
        meta={{
          ...seo,
          canonical: `${SITE_ORIGIN}${path}`,
          openGraph: { type: 'website', image: SHARE_IMAGE },
          breadcrumb: trail,
        }}
      />
      <Breadcrumbs trail={trail} />

      <div className="container-page pb-16 lg:pb-20">
        <h1 className="page-title lg:pt-3">{title}</h1>
        <p className="section-lead mt-3 max-w-measure">{lead}</p>

        <div className="mt-6 border-t border-line-strong pt-6 lg:mt-8 lg:grid lg:grid-cols-[17rem_1fr] lg:gap-12 lg:pt-8 xl:grid-cols-[26rem_1fr] xl:gap-28">
          <SectionList sections={[...sections, questions]} />

          {/* Narrower than max-w-measure, which runs past 80 characters in long text. */}
          <div className="max-w-[60ch] text-lead text-ink-body">
            <p className="text-prose text-ink-muted">
              Last updated <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
            </p>
            <div className="mt-4 space-y-4">
              <p>{intro}</p>
              {points && <BulletList items={points} />}
            </div>

            {sections.map((section) => (
              <LegalSection key={section.id} id={section.id} title={section.title}>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={index === section.emphasizeIndex ? 'font-semibold text-ink' : ''}
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && <BulletList items={section.bullets} />}
                {section.closing}
              </LegalSection>
            ))}

            <LegalSection id={questions.id} title={questions.title}>
              <p>{questions.text}</p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a href={`tel:${PHONE_NUMBER}`} className="btn-secondary">
                  <Icon name="phone" className="h-4 w-4" />
                  {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline">
                  Email Us
                </a>
              </div>
            </LegalSection>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LegalPage;
