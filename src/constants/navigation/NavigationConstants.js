// The header and footer both render this list. A section `id` must match the id on
// that page's section, or the link goes nowhere.
export const SITE_NAV = [
  { to: '/', label: 'Home' },
  {
    to: '/about',
    label: 'About Us',
    sections: [
      { id: 'the-beginning', label: 'The Beginning', blurb: 'From a backyard plant to a fleet.' },
      { id: 'what-we-do', label: 'What We Do', blurb: 'Vessels, barges, and shipping plans.' },
      { id: 'core-values', label: 'Core Values', blurb: 'What every shift is held to.' },
      { id: 'srm-family', label: 'The SRM Family', blurb: 'The companies alongside us.' },
    ],
  },
  { to: '/equipment', label: 'Equipment' },
  {
    to: '/careers',
    label: 'Careers',
    sections: [
      { id: 'open-positions', label: 'Open Positions', blurb: 'Wheelman and deckhand work.' },
      { id: 'application', label: 'Employment Application', blurb: 'About fifteen minutes.' },
    ],
  },
  {
    to: '/contact',
    label: 'Contact Us',
    sections: [
      { id: 'reach-us', label: 'Phone and Offices', blurb: 'One number, two addresses.' },
      { id: 'hiring', label: 'Hiring', blurb: 'Where applications are handled.' },
    ],
  },
];

// The skip link, the route-change focus move, and the <main> element itself
// all name this id, so it lives beside the nav rather than inside a component.
export const MAIN_CONTENT_ID = 'main-content';

export const CAREERS_PATH = '/careers';
export const APPLICATION_PATH = `${CAREERS_PATH}#application`;
