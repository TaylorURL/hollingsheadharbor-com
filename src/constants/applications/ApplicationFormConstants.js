import { EMPLOYER_FIELDS } from './ApplicationConstants';

/* Keep this in the form's order: the error summary and the jump to the first error follow it.
   Questions are in sentence case; field labels are in Title Case. */
export const FIELD_LABELS = {
  position: 'Which position are you applying for?',
  maritimeExperience: 'Do you have maritime job experience?',
  usCitizen: 'Are you a US citizen?',
  hasTwic: 'Do you have a valid TWIC?',
  hasMmc: 'Do you have a valid MMC?',
  hasDriversLicense: "Do you have a valid driver's license?",
  driversLicenseNumber: "Driver's License Number",
  startDate: 'When can you start?',
  firstName: 'First Name',
  lastName: 'Last Name',
  street: 'Street Address',
  street2: 'Address Line 2',
  city: 'City',
  state: 'State',
  zip: 'ZIP Code',
  email: 'Email Address',
  phone: 'Phone Number',
  dateOfBirth: 'Date of Birth',
  ssn: 'Social Security Number',
  education: 'Highest Level of Education',
  physicalExam: 'Have you had a physical exam in the last 5 years?',
  hasCondition:
    'Do you have a physical or mental condition that may hinder performance of this job?',
  conditionDetail: 'Please explain',
  hadInjury: 'Have you ever had an on-the-job injury?',
  injuryDate: 'Approximate Date of Injury',
  injuryEmployer: 'Employer at Time of Injury',
  injuryNature: 'Nature of Injury',
  injuryDisabled: 'Were you disabled?',
  injuryTimeOff: 'Approximate Length of Time Off Work',
  abideSafetyRules: 'Will you abide by the safety rules of Hollingshead Harbor?',
  convicted: 'Have you ever been convicted of a criminal offense?',
  convictionDate: 'Date of Conviction',
  convictionNature: 'Location and Nature of Conviction',
  convictionDisposition: 'Disposition of Offense',
  agreed: 'I have read and agree to the terms above.',
  signature: 'Signature of Applicant',
  signatureDate: 'Date',
  resume: 'Attach a Resume',
};

export const EMPLOYER_LABELS = Object.fromEntries(
  EMPLOYER_FIELDS.map((field) => [field.name, field.label])
);

export const INITIAL_VALUES = {
  position: '',
  maritimeExperience: '',
  usCitizen: '',
  hasTwic: '',
  hasMmc: '',
  hasDriversLicense: '',
  driversLicenseNumber: '',
  startDate: '',

  firstName: '',
  lastName: '',
  street: '',
  street2: '',
  city: '',
  state: '',
  zip: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  ssn: '',
  education: '',

  physicalExam: '',
  hasCondition: '',
  conditionDetail: '',
  hadInjury: '',
  injuryDate: '',
  injuryEmployer: '',
  injuryNature: '',
  injuryDisabled: '',
  injuryTimeOff: '',
  abideSafetyRules: '',
  convicted: '',
  convictionDate: '',
  convictionNature: '',
  convictionDisposition: '',

  agreed: false,
  signature: '',
  signatureDate: '',
};

export const PARTS = [
  { id: 'part-position', title: 'Position' },
  { id: 'part-contact', title: 'Contact Information' },
  { id: 'part-employment', title: 'Employment History' },
  { id: 'part-personal', title: 'Personal History' },
  { id: 'part-sign', title: 'Read and Sign' },
];
