import { digitsOnly } from './ApplicationFormatUtility';

const ALWAYS_REQUIRED = {
  position: 'Choose the position you are applying for.',
  maritimeExperience: 'Answer required.',
  usCitizen: 'Answer required.',
  hasTwic: 'Answer required.',
  hasMmc: 'Answer required.',
  hasDriversLicense: 'Answer required.',
  driversLicenseNumber: "Enter your driver's license number.",
  startDate: 'Enter the date you can start.',
  firstName: 'Enter your first name.',
  lastName: 'Enter your last name.',
  street: 'Enter your street address.',
  city: 'Enter your city.',
  state: 'Select your state.',
  zip: 'Enter your ZIP code.',
  email: 'Enter your email address.',
  phone: 'Enter your phone number.',
  dateOfBirth: 'Enter your date of birth.',
  ssn: 'Enter your Social Security number.',
  education: 'Select your highest level of education.',
  physicalExam: 'Answer required.',
  hasCondition: 'Answer required.',
  hadInjury: 'Answer required.',
  abideSafetyRules: 'Answer required.',
  convicted: 'Answer required.',
  signature: 'Type your full name as your signature.',
  signatureDate: 'Enter the date.',
};

const EMPLOYER_REQUIRED = {
  name: 'Enter the employer and supervisor name.',
  street: 'Enter the street address.',
  city: 'Enter the city.',
  state: 'Select the state.',
  zip: 'Enter the ZIP code.',
  phone: 'Enter the phone number.',
  work: 'Describe the type of work done.',
  from: 'Enter the start date.',
  to: 'Enter the end date.',
  reason: 'Enter the reason for leaving.',
};

/* Returns { field: message }; empty means the form can be sent. Employer fields are
   keyed `employer<index>.<field>`. */
export function validate(values, employers) {
  const errors = {};

  for (const [field, message] of Object.entries(ALWAYS_REQUIRED)) {
    if (!String(values[field]).trim()) errors[field] = message;
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (values.phone && digitsOnly(values.phone).length !== 10) {
    errors.phone = 'Enter a 10-digit phone number.';
  }
  if (values.ssn && digitsOnly(values.ssn).length !== 9) {
    errors.ssn = 'Enter all 9 digits.';
  }
  if (values.hasCondition === 'Yes' && !values.conditionDetail.trim()) {
    errors.conditionDetail = 'Please explain the condition.';
  }
  if (values.hadInjury === 'Yes') {
    if (!values.injuryDate) errors.injuryDate = 'Enter the approximate date.';
    if (!values.injuryEmployer.trim()) errors.injuryEmployer = 'Enter the employer.';
    if (!values.injuryNature.trim()) errors.injuryNature = 'Describe the injury.';
    if (!values.injuryDisabled) errors.injuryDisabled = 'Answer required.';
  }
  if (values.convicted === 'Yes') {
    if (!values.convictionDate) errors.convictionDate = 'Enter the date.';
    if (!values.convictionNature.trim()) {
      errors.convictionNature = 'Enter the location and nature.';
    }
    if (!values.convictionDisposition.trim()) {
      errors.convictionDisposition = 'Enter the disposition.';
    }
  }
  if (!values.agreed) {
    errors.agreed = 'You must agree to the terms to submit an application.';
  }

  // Only the most recent employer is required, so a short work history is not blocked.
  // A later employer that has been started must be finished.
  employers.forEach((employer, index) => {
    const isStarted = Object.values(employer).some((field) => field.trim());
    if (index > 0 && !isStarted) return;
    for (const [field, message] of Object.entries(EMPLOYER_REQUIRED)) {
      if (!employer[field].trim()) errors[`employer${index}.${field}`] = message;
    }
  });

  return errors;
}
