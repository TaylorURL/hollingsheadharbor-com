import { Link } from 'react-router-dom';
import LegalPage from './parts/LegalPage';
import { BUSINESS_LEGAL_NAME } from '../../constants/companies/CompanyConstants';

// Update when the wording changes, so a reader knows which version they agreed to.
const LAST_UPDATED = '2026-08-26';

const TERMS_SECTIONS = [
  {
    id: 'accepting',
    title: 'Accepting these terms',
    paragraphs: [
      `These terms apply to everyone who uses hollingsheadharbor.com. Using the site means you accept them. If you do not accept them, please do not use the site.`,
    ],
  },
  {
    id: 'using-the-site',
    title: 'Using this website',
    paragraphs: [
      'The site is here to describe our marine transportation and harbor services, to let you reach the office, and to take employment applications.',
      'Do not use it to disrupt it or the network it runs on, to reach any part of it that is not public, or to submit anything unlawful or anything that is not yours to submit.',
    ],
  },
  {
    id: 'published-information',
    title: 'Information published here',
    paragraphs: [
      'Equipment listings, service descriptions, and harbor coverage are published as a guide. Dimensions, horsepower, capacity, and availability are confirmed when we quote your route and tonnage.',
      'Nothing on this site is an offer to carry a shipment or a guarantee that a vessel or barge is available.',
    ],
  },
  {
    id: 'employment-applications',
    title: 'Employment applications',
    paragraphs: [
      'What you submit through the application form is used to consider you for work with us. The application states what you are certifying when you sign it, including what a misstatement means for an offer.',
    ],
    closing: (
      <p>
        How that information is handled is set out in the{' '}
        <Link to="/privacy-policy" className="text-link">
          Privacy Policy
        </Link>
        , along with the SMS terms that apply if you give us a mobile number.
      </p>
    ),
  },
  {
    id: 'names-and-content',
    title: 'Names, marks, and content',
    paragraphs: [
      `The name, logo, text, photographs, and page designs on this site belong to ${BUSINESS_LEGAL_NAME} or to the SRM family of companies.`,
      'You are welcome to read and print pages for your own use. Republishing or reusing them commercially takes our written permission first.',
    ],
  },
  {
    id: 'other-sites',
    title: 'Links to other sites',
    paragraphs: [
      'Some links lead to sites we do not run, including the main SRM website and our social profiles. We do not control what those sites publish or how they handle your information.',
    ],
  },
  {
    id: 'no-warranty',
    title: 'No warranty',
    paragraphs: [
      'The site is provided as it is. We do not warrant that it will be uninterrupted or free of errors, or that every figure on it is complete and current at every moment.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    paragraphs: [
      'We may update these terms. The version on this page is the one that applies, and using the site after a change means you accept the updated terms.',
    ],
  },
];

const QUESTIONS = {
  id: 'questions',
  title: 'Questions about these terms?',
  text: 'Call or email the office and we will answer them.',
};

function TermsView() {
  return (
    <LegalPage
      title="Terms of use"
      lead="These are the terms that apply to anyone using this website."
      name="Terms of Use"
      path="/terms"
      seo={{
        title: 'Terms of Use | Hollingshead Harbor',
        description:
          'The terms that apply to using this website: permitted use, the accuracy of published equipment and service information, and employment applications.',
      }}
      lastUpdated={LAST_UPDATED}
      intro="These terms cover the website itself. The terms of carriage for a shipment are agreed separately, in writing, when we quote the work."
      sections={TERMS_SECTIONS}
      questions={QUESTIONS}
    />
  );
}

export default TermsView;
