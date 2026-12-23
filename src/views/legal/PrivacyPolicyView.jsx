import LegalPage from './parts/LegalPage';
import { SITE_ORIGIN } from '../../constants/companies/CompanyConstants';

// Update when the wording changes, so a reader knows which version they agreed to.
const LAST_UPDATED = '2026-08-26';

const OVERVIEW_POINTS = [
  'What personally identifiable information is collected from you through the website, how it is used, and with whom it may be shared.',
  'What choices are available to you regarding the use of your data.',
  'The security procedures in place to protect the misuse of your information.',
  'How you can correct any inaccuracies in the information.',
];

const ACCESS_OPTIONS = [
  'See what data we have about you, if any.',
  'Change or correct any data we have about you.',
  'Have us delete any data we have about you.',
  'Express any concern you have about our use of your data.',
];

const POLICY_SECTIONS = [
  {
    id: 'information-use',
    title: 'Information collection, use, and sharing',
    paragraphs: [
      'We are the sole owners of the information collected on this site. We only have access to/collect information that you voluntarily give us via email or other direct contact from you. We will not sell or rent this information to anyone.',
      'Information collected through the form, including phone numbers, is used solely for the purpose of responding to inquiries. If you provide a mobile phone number, you consent to receive SMS text messages related to your inquiry. We do not retain or store this information beyond the completion of your request and do not use it for any other purpose unless specified. We ensure compliance with all relevant regulations regarding SMS communication and user consent.',
      'We will use your information to respond to you, regarding the reason you contacted us. We will not share your information with any third party outside of our organization, other than as necessary to fulfill your request, e.g. to ship an order.',
      'SMS consent is not shared with third parties.',
      'Unless you ask us not to, we may contact you via email in the future to tell you about specials, new products or services, or changes to this privacy policy.',
    ],
    emphasizeIndex: 3,
  },
  {
    id: 'sms-terms',
    title: 'SMS terms of service',
    paragraphs: [
      'By opting into SMS from a web form or other medium, you are agreeing to receive SMS messages from Hollingshead Harbor.',
      'This includes SMS messages for conversations (external) and conversations (between employees). Message frequency varies. Message and data rates may apply.',
    ],
    closing: (
      <>
        <p>
          See privacy policy at{' '}
          <a href={`${SITE_ORIGIN}/privacy-policy`} className="text-link">
            hollingsheadharbor.com/privacy-policy
          </a>
        </p>
        <p className="font-semibold text-ink">
          Message HELP for help. Reply STOP to any message to opt out.
        </p>
      </>
    ),
  },
  {
    id: 'your-access',
    title: 'Your access to and control over information',
    paragraphs: [
      'You may opt out of any future contacts from us at any time. You can do the following at any time by contacting us via the email address or phone number given on our website:',
    ],
    bullets: ACCESS_OPTIONS,
  },
  {
    id: 'security',
    title: 'Security',
    paragraphs: [
      'We take precautions to protect your information. When you submit sensitive information via the website, your information is protected both online and offline.',
      'Wherever we collect sensitive information (such as credit card data), that information is encrypted and transmitted to us in a secure way. You can verify this by looking for a lock icon in the address bar and looking for "https" at the beginning of the address of the Web page.',
      'While we use encryption to protect sensitive information transmitted online, we also protect your information offline. Only employees who need the information to perform a specific job (for example, billing or customer service) are granted access to personally identifiable information. The computers/servers in which we store personally identifiable information are kept in a secure environment.',
    ],
  },
];

const QUESTIONS = {
  id: 'questions',
  title: 'Questions or concerns?',
  text: 'If you feel that we are not abiding by this privacy policy, please contact us directly:',
};

function PrivacyPolicyView() {
  return (
    <LegalPage
      title="Privacy policy"
      lead="This is how information reaching this site is collected, used, and protected."
      name="Privacy Policy"
      path="/privacy-policy"
      seo={{
        title: 'Privacy Policy | Hollingshead Harbor',
        description:
          'What this site collects, how it is used and shared, the SMS terms that apply, and how to see, correct, or delete the data Hollingshead Harbor holds.',
      }}
      lastUpdated={LAST_UPDATED}
      intro={
        <>
          This privacy notice discloses the privacy practices for{' '}
          <span className="font-semibold text-ink">hollingsheadharbor.com</span>. It applies solely
          to information collected by this website and notifies you of the following:
        </>
      }
      points={OVERVIEW_POINTS}
      sections={POLICY_SECTIONS}
      questions={QUESTIONS}
    />
  );
}

export default PrivacyPolicyView;
