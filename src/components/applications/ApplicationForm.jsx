import { useEffect, useRef, useState } from 'react';
import Icon from '../icons/Icon';
import { CheckboxField } from './CheckboxField';
import { ChoiceField } from './ChoiceField';
import { EmploymentHistory } from './EmploymentHistory';
import { FieldGrid } from './FieldGrid';
import { FileField } from './FileField';
import { FormProgress } from './FormProgress';
import { FormSection } from './FormSection';
import { SelectField } from './SelectField';
import { TextAreaField } from './TextAreaField';
import { TextField } from './TextField';
import {
  APPLICATION_ENDPOINT,
  CERTIFICATION_TEXT,
  EDUCATION_OPTIONS,
  EMPLOYER_FIELDS,
  EMPLOYER_SLOTS,
  MAX_RESUME_BYTES,
  POSITION_OPTIONS,
  PROBATIONARY_TEXT,
  RESUME_ACCEPT,
  US_STATES,
  emptyEmployer,
} from '../../constants/applications/ApplicationConstants';
import { PHONE_DISPLAY, PHONE_NUMBER } from '../../constants/companies/CompanyConstants';

/* Keep this in the form's order: the error summary and the jump to the first error follow it.
   Questions are in sentence case; field labels are in Title Case. */
const FIELD_LABELS = {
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

const EMPLOYER_LABELS = Object.fromEntries(
  EMPLOYER_FIELDS.map((field) => [field.name, field.label])
);

function employerBlockTitle(index) {
  return index === 0 ? 'Most recent employer' : `Previous employer ${index + 1}`;
}

const EMPLOYER_ERROR_KEYS = Array.from({ length: EMPLOYER_SLOTS }, (_, index) =>
  EMPLOYER_FIELDS.map((field) => `employer${index}.${field.name}`)
).flat();

const TOP_LEVEL_KEYS = Object.keys(FIELD_LABELS);
const HISTORY_START = TOP_LEVEL_KEYS.indexOf('physicalExam');

// Employment history comes between the contact and personal history sections on the form.
const ERROR_ORDER = [
  ...TOP_LEVEL_KEYS.slice(0, HISTORY_START),
  ...EMPLOYER_ERROR_KEYS,
  ...TOP_LEVEL_KEYS.slice(HISTORY_START),
];

// Error keys use a dot; element ids use a dash so they work as link anchors.
function anchorId(errorKey) {
  return `field-${errorKey.replace('.', '-')}`;
}

function labelForError(errorKey) {
  const employer = errorKey.match(/^employer(\d+)\.(.+)$/);
  if (!employer) return FIELD_LABELS[errorKey] ?? errorKey;
  return `${employerBlockTitle(Number(employer[1]))}: ${EMPLOYER_LABELS[employer[2]]}`;
}

const INITIAL_VALUES = {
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

function digitsOnly(value) {
  return value.replace(/\D/g, '');
}

function formatPhone(value) {
  const digits = digitsOnly(value).slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function formatSsn(value) {
  const digits = digitsOnly(value).slice(0, 9);
  if (digits.length <= 3) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
}

function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('The file could not be read.'));
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.readAsDataURL(file);
  });
}

/* Returns { field: message }; empty means the form can be sent. Employer fields are
   keyed `employer<index>.<field>`. */
function validate(values, employers) {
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

const PARTS = [
  { id: 'part-position', title: 'Position' },
  { id: 'part-contact', title: 'Contact Information' },
  { id: 'part-employment', title: 'Employment History' },
  { id: 'part-personal', title: 'Personal History' },
  { id: 'part-sign', title: 'Read and Sign' },
];
const PART_IDS = PARTS.map((part) => part.id);

const CONTACT_START = TOP_LEVEL_KEYS.indexOf('firstName');
const SIGN_START = TOP_LEVEL_KEYS.indexOf('agreed');

function partOf(errorKey) {
  const position = TOP_LEVEL_KEYS.indexOf(errorKey);
  if (position === -1) return 2;
  if (position < CONTACT_START) return 0;
  if (position < HISTORY_START) return 1;
  return position < SIGN_START ? 3 : 4;
}

/* `left` counts what still stops the form from being sent; `wrong` counts the messages the
   last attempt left on screen. */
function partProgress(unanswered, errors) {
  const count = (keys, index) => keys.filter((key) => partOf(key) === index).length;
  return PARTS.map((part, index) => ({
    ...part,
    left: count(Object.keys(unanswered), index),
    wrong: count(Object.keys(errors), index),
  }));
}

function goToField(errorKey) {
  const element = document.getElementById(anchorId(errorKey));
  const control = element?.tagName === 'FIELDSET' ? element.querySelector('button') : element;
  control?.focus({ preventScroll: true });
  control?.scrollIntoView({ block: 'center' });
}

// `data-sent` tells the careers page to drop its introduction to the form.
function SuccessPanel({ position, onReset }) {
  const panelRef = useRef(null);
  const headingRef = useRef(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <div
      ref={panelRef}
      data-sent=""
      role="status"
      className="scroll-mt-[2rem] pb-16 lg:scroll-mt-[2.5rem] lg:pb-32"
    >
      <Icon name="check-circle" className="h-12 w-12 text-accent" strokeWidth={1.5} />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 font-display text-3xl font-bold text-ink focus:outline-none"
      >
        Application received
      </h2>
      <p className="mt-3 max-w-lg text-lead text-ink-body">
        We have your {position.toLowerCase()} application. Our hiring office will contact you about
        next steps.
      </p>
      <p className="mt-3 max-w-lg text-prose text-ink-body">
        Questions before then? Call{' '}
        <a href={`tel:${PHONE_NUMBER}`} className="text-link whitespace-nowrap">
          {PHONE_DISPLAY}
        </a>
        .
      </p>
      <button type="button" onClick={onReset} className="btn-outline mt-7">
        Submit Another Application
      </button>
    </div>
  );
}

const LISTED_ERRORS_MAX = 6;

/* A few errors are listed one by one. Past that, one line per part: a list of thirty fields
   would push the form itself off the screen. */
function ErrorSummary({ errors, ref }) {
  const keys = ERROR_ORDER.filter((key) => errors[key]);
  if (keys.length === 0) return null;

  const lines =
    keys.length <= LISTED_ERRORS_MAX
      ? keys.map((key) => ({ key, label: labelForError(key), note: errors[key] }))
      : PARTS.map((part, index) => {
          const inPart = keys.filter((key) => partOf(key) === index);
          return { key: inPart[0], label: part.title, note: `${inPart.length} to fix` };
        }).filter((line) => line.key);

  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="mt-6 scroll-mt-[5.5rem] border-l-2 border-danger bg-danger-surface px-5 py-4 focus:outline-none lg:mt-0 lg:scroll-mt-[2rem]"
    >
      <p className="text-base font-semibold text-danger-ink">
        {keys.length === 1
          ? 'One answer needs fixing before we can take this application.'
          : `${keys.length} answers need fixing before we can take this application.`}
      </p>
      <ul className="mt-1.5">
        {lines.map((line) => (
          <li key={line.key}>
            <a
              href={`#${anchorId(line.key)}`}
              onClick={(event) => {
                event.preventDefault();
                goToField(line.key);
              }}
              className="pressable flex min-h-control flex-wrap items-center gap-x-3 py-1.5 text-base text-ink-body md:min-h-0"
            >
              <span className="font-semibold text-accent underline decoration-accent/35 underline-offset-4">
                {line.label}
              </span>
              <span>{line.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EmployerBlock({ index, employer, errors, onChange, action }) {
  const set = (field) => (value) => onChange(index, field, value);
  const errorFor = (field) => errors[`employer${index}.${field}`];
  const isOptional = index > 0;
  const fieldName = (field) => `employer${index}-${field}`;

  return (
    <div>
      <div className="mb-4 flex min-h-control items-center justify-between gap-3">
        <h4 className="font-display text-xl font-bold text-ink">{employerBlockTitle(index)}</h4>
        {action}
      </div>

      <div className="space-y-6">
        <TextField
          name={fieldName('name')}
          label={EMPLOYER_LABELS.name}
          value={employer.name}
          onChange={set('name')}
          required={!isOptional}
          error={errorFor('name')}
          autoComplete="off"
        />
        <TextField
          name={fieldName('street')}
          label={EMPLOYER_LABELS.street}
          value={employer.street}
          onChange={set('street')}
          required={!isOptional}
          error={errorFor('street')}
          autoComplete="off"
        />
        <FieldGrid columns={3}>
          <TextField
            name={fieldName('city')}
            label={EMPLOYER_LABELS.city}
            value={employer.city}
            onChange={set('city')}
            required={!isOptional}
            error={errorFor('city')}
            autoComplete="off"
          />
          <SelectField
            name={fieldName('state')}
            label={EMPLOYER_LABELS.state}
            value={employer.state}
            onChange={set('state')}
            options={US_STATES}
            required={!isOptional}
            error={errorFor('state')}
            autoComplete="off"
          />
          <TextField
            name={fieldName('zip')}
            label={EMPLOYER_LABELS.zip}
            value={employer.zip}
            onChange={set('zip')}
            inputMode="numeric"
            required={!isOptional}
            error={errorFor('zip')}
            autoComplete="off"
          />
        </FieldGrid>
        <FieldGrid>
          <TextField
            name={fieldName('phone')}
            label={EMPLOYER_LABELS.phone}
            type="tel"
            value={employer.phone}
            onChange={(value) => set('phone')(formatPhone(value))}
            placeholder="555-555-5555"
            required={!isOptional}
            error={errorFor('phone')}
            autoComplete="off"
          />
          <TextField
            name={fieldName('work')}
            label={EMPLOYER_LABELS.work}
            value={employer.work}
            onChange={set('work')}
            required={!isOptional}
            error={errorFor('work')}
            autoComplete="off"
          />
        </FieldGrid>
        <FieldGrid>
          <TextField
            name={fieldName('from')}
            label={EMPLOYER_LABELS.from}
            type="date"
            value={employer.from}
            onChange={set('from')}
            required={!isOptional}
            error={errorFor('from')}
            autoComplete="off"
          />
          <TextField
            name={fieldName('to')}
            label={EMPLOYER_LABELS.to}
            type="date"
            value={employer.to}
            onChange={set('to')}
            required={!isOptional}
            error={errorFor('to')}
            autoComplete="off"
          />
        </FieldGrid>
        <TextField
          name={fieldName('reason')}
          label={EMPLOYER_LABELS.reason}
          value={employer.reason}
          onChange={set('reason')}
          required={!isOptional}
          error={errorFor('reason')}
          autoComplete="off"
        />
      </div>
    </div>
  );
}

function ApplicationForm({ progressSlot = null }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [employers, setEmployers] = useState(() =>
    Array.from({ length: EMPLOYER_SLOTS }, emptyEmployer)
  );
  const [resume, setResume] = useState(null);
  const [resumeError, setResumeError] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const formRef = useRef(null);
  const summaryRef = useRef(null);
  const hasNewErrors = useRef(false);

  // Bots fill every input they find; a real applicant never sees this one.
  const [honeypot, setHoneypot] = useState('');

  // A failed submit goes to the summary, once it has rendered; its links go to the fields.
  useEffect(() => {
    if (!hasNewErrors.current) return;
    hasNewErrors.current = false;
    summaryRef.current?.focus({ preventScroll: true });
    summaryRef.current?.scrollIntoView({ block: 'start' });
  }, [errors]);

  const set = (field) => (value) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const setEmployerField = (index, field, value) => {
    setEmployers((previous) =>
      previous.map((employer, slot) =>
        slot === index ? { ...employer, [field]: value } : employer
      )
    );
    setErrors((previous) => {
      const key = `employer${index}.${field}`;
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const handleResume = (file) => {
    if (file && file.size > MAX_RESUME_BYTES) {
      setResume(null);
      setResumeError('That file is over 3 MB. Please attach a smaller one.');
      return;
    }
    setResumeError('');
    setResume(file);
  };

  const reset = () => {
    setValues(INITIAL_VALUES);
    setEmployers(Array.from({ length: EMPLOYER_SLOTS }, emptyEmployer));
    setResume(null);
    setErrors({});
    setStatus('idle');
    setSubmitError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values, employers);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      hasNewErrors.current = true;
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    try {
      const payload = { ...values, employers, website: honeypot };
      if (resume) {
        payload.resume = {
          filename: resume.name,
          content: await readAsBase64(resume),
        };
      }

      const response = await fetch(APPLICATION_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || 'The application could not be submitted.');
      }

      setStatus('success');
      window.scrollTo({ top: formRef.current?.offsetTop ?? 0 });
    } catch (error) {
      setStatus('error');
      setSubmitError(error.message);
    }
  };

  if (status === 'success') {
    return (
      <div ref={formRef}>
        <SuccessPanel position={values.position} onReset={reset} />
      </div>
    );
  }

  const wrongCount = Object.keys(errors).length;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-7 lg:space-y-14">
      <FormProgress
        parts={partProgress(validate(values, employers), errors)}
        ids={PART_IDS}
        slot={progressSlot}
      />
      <ErrorSummary ref={summaryRef} errors={errors} />

      <FormSection
        id="part-position"
        number={1}
        title="Position"
        description="The job you are applying for, and the credentials you hold."
      >
        <ChoiceField
          name="position"
          label={FIELD_LABELS.position}
          value={values.position}
          onChange={set('position')}
          options={POSITION_OPTIONS}
          required
          error={errors.position}
        />
        <FieldGrid>
          <ChoiceField
            name="maritimeExperience"
            label={FIELD_LABELS.maritimeExperience}
            value={values.maritimeExperience}
            onChange={set('maritimeExperience')}
            required
            error={errors.maritimeExperience}
          />
          <ChoiceField
            name="usCitizen"
            label={FIELD_LABELS.usCitizen}
            value={values.usCitizen}
            onChange={set('usCitizen')}
            required
            error={errors.usCitizen}
          />
          <ChoiceField
            name="hasTwic"
            label={FIELD_LABELS.hasTwic}
            value={values.hasTwic}
            onChange={set('hasTwic')}
            required
            error={errors.hasTwic}
          />
          <ChoiceField
            name="hasMmc"
            label={FIELD_LABELS.hasMmc}
            value={values.hasMmc}
            onChange={set('hasMmc')}
            required
            error={errors.hasMmc}
          />
        </FieldGrid>
        <FieldGrid>
          <ChoiceField
            name="hasDriversLicense"
            label={FIELD_LABELS.hasDriversLicense}
            value={values.hasDriversLicense}
            onChange={set('hasDriversLicense')}
            required
            error={errors.hasDriversLicense}
          />
          <TextField
            name="driversLicenseNumber"
            label={FIELD_LABELS.driversLicenseNumber}
            value={values.driversLicenseNumber}
            onChange={set('driversLicenseNumber')}
            required
            error={errors.driversLicenseNumber}
            autoComplete="off"
          />
        </FieldGrid>
        <TextField
          name="startDate"
          label={FIELD_LABELS.startDate}
          type="date"
          value={values.startDate}
          onChange={set('startDate')}
          required
          error={errors.startDate}
          autoComplete="off"
        />
      </FormSection>

      <FormSection id="part-contact" number={2} title="Your contact information">
        <FieldGrid>
          <TextField
            name="firstName"
            label={FIELD_LABELS.firstName}
            value={values.firstName}
            onChange={set('firstName')}
            required
            error={errors.firstName}
            autoComplete="given-name"
          />
          <TextField
            name="lastName"
            label={FIELD_LABELS.lastName}
            value={values.lastName}
            onChange={set('lastName')}
            required
            error={errors.lastName}
            autoComplete="family-name"
          />
        </FieldGrid>
        <TextField
          name="street"
          label={FIELD_LABELS.street}
          value={values.street}
          onChange={set('street')}
          required
          error={errors.street}
          autoComplete="address-line1"
        />
        <TextField
          name="street2"
          label={FIELD_LABELS.street2}
          value={values.street2}
          onChange={set('street2')}
          autoComplete="address-line2"
        />
        <FieldGrid columns={3}>
          <TextField
            name="city"
            label={FIELD_LABELS.city}
            value={values.city}
            onChange={set('city')}
            required
            error={errors.city}
            autoComplete="address-level2"
          />
          <SelectField
            name="state"
            label={FIELD_LABELS.state}
            value={values.state}
            onChange={set('state')}
            options={US_STATES}
            required
            error={errors.state}
            autoComplete="address-level1"
          />
          <TextField
            name="zip"
            label={FIELD_LABELS.zip}
            value={values.zip}
            onChange={set('zip')}
            inputMode="numeric"
            required
            error={errors.zip}
            autoComplete="postal-code"
          />
        </FieldGrid>
        <FieldGrid>
          <TextField
            name="email"
            label={FIELD_LABELS.email}
            type="email"
            value={values.email}
            onChange={set('email')}
            required
            error={errors.email}
            autoComplete="email"
          />
          <TextField
            name="phone"
            label={FIELD_LABELS.phone}
            type="tel"
            value={values.phone}
            onChange={(value) => set('phone')(formatPhone(value))}
            placeholder="555-555-5555"
            required
            error={errors.phone}
            autoComplete="tel-national"
          />
        </FieldGrid>
        <FieldGrid>
          <TextField
            name="dateOfBirth"
            label={FIELD_LABELS.dateOfBirth}
            type="date"
            value={values.dateOfBirth}
            onChange={set('dateOfBirth')}
            required
            error={errors.dateOfBirth}
            autoComplete="bday"
          />
          <TextField
            name="ssn"
            label={FIELD_LABELS.ssn}
            value={values.ssn}
            onChange={(value) => set('ssn')(formatSsn(value))}
            placeholder="000-00-0000"
            inputMode="numeric"
            required
            error={errors.ssn}
            hint="Used for the pre-employment background and drug screen."
            autoComplete="off"
          />
        </FieldGrid>
        <SelectField
          name="education"
          label={FIELD_LABELS.education}
          value={values.education}
          onChange={set('education')}
          options={EDUCATION_OPTIONS}
          required
          error={errors.education}
          autoComplete="off"
        />
      </FormSection>

      <FormSection
        id="part-employment"
        number={3}
        title="Employment history"
        description="Start with your current or most recent employer, including the name of your supervisor."
      >
        <EmploymentHistory
          employers={employers}
          onChange={setEmployerField}
          renderEmployer={(index, action) => (
            <EmployerBlock
              index={index}
              employer={employers[index]}
              errors={errors}
              onChange={setEmployerField}
              action={action}
            />
          )}
        />
      </FormSection>

      <FormSection id="part-personal" number={4} title="Personal history">
        <FieldGrid>
          <ChoiceField
            name="physicalExam"
            label={FIELD_LABELS.physicalExam}
            value={values.physicalExam}
            onChange={set('physicalExam')}
            required
            error={errors.physicalExam}
          />
          <ChoiceField
            name="hasCondition"
            label={FIELD_LABELS.hasCondition}
            value={values.hasCondition}
            onChange={set('hasCondition')}
            required
            error={errors.hasCondition}
          />
        </FieldGrid>
        {values.hasCondition === 'Yes' && (
          <TextAreaField
            name="conditionDetail"
            label={FIELD_LABELS.conditionDetail}
            value={values.conditionDetail}
            onChange={set('conditionDetail')}
            required
            error={errors.conditionDetail}
            autoComplete="off"
          />
        )}

        <ChoiceField
          name="hadInjury"
          label={FIELD_LABELS.hadInjury}
          value={values.hadInjury}
          onChange={set('hadInjury')}
          required
          error={errors.hadInjury}
        />
        {values.hadInjury === 'Yes' && (
          <div className="space-y-6 border-l-2 border-line-strong pl-4 md:pl-6">
            <FieldGrid>
              <TextField
                name="injuryDate"
                label={FIELD_LABELS.injuryDate}
                type="date"
                value={values.injuryDate}
                onChange={set('injuryDate')}
                required
                error={errors.injuryDate}
                autoComplete="off"
              />
              <TextField
                name="injuryEmployer"
                label={FIELD_LABELS.injuryEmployer}
                value={values.injuryEmployer}
                onChange={set('injuryEmployer')}
                required
                error={errors.injuryEmployer}
                autoComplete="off"
              />
            </FieldGrid>
            <TextField
              name="injuryNature"
              label={FIELD_LABELS.injuryNature}
              value={values.injuryNature}
              onChange={set('injuryNature')}
              required
              error={errors.injuryNature}
              autoComplete="off"
            />
            <FieldGrid>
              <ChoiceField
                name="injuryDisabled"
                label={FIELD_LABELS.injuryDisabled}
                value={values.injuryDisabled}
                onChange={set('injuryDisabled')}
                required
                error={errors.injuryDisabled}
              />
              <TextField
                name="injuryTimeOff"
                label={FIELD_LABELS.injuryTimeOff}
                value={values.injuryTimeOff}
                onChange={set('injuryTimeOff')}
                autoComplete="off"
              />
            </FieldGrid>
          </div>
        )}

        <ChoiceField
          name="abideSafetyRules"
          label={FIELD_LABELS.abideSafetyRules}
          value={values.abideSafetyRules}
          onChange={set('abideSafetyRules')}
          required
          error={errors.abideSafetyRules}
        />

        <ChoiceField
          name="convicted"
          label={FIELD_LABELS.convicted}
          hint="Do not include traffic or parking tickets. A conviction does not automatically bar you from employment."
          value={values.convicted}
          onChange={set('convicted')}
          required
          error={errors.convicted}
        />
        {values.convicted === 'Yes' && (
          <div className="space-y-6 border-l-2 border-line-strong pl-4 md:pl-6">
            <TextField
              name="convictionDate"
              label={FIELD_LABELS.convictionDate}
              type="date"
              value={values.convictionDate}
              onChange={set('convictionDate')}
              required
              error={errors.convictionDate}
              autoComplete="off"
            />
            <TextField
              name="convictionNature"
              label={FIELD_LABELS.convictionNature}
              value={values.convictionNature}
              onChange={set('convictionNature')}
              required
              error={errors.convictionNature}
              autoComplete="off"
            />
            <TextField
              name="convictionDisposition"
              label={FIELD_LABELS.convictionDisposition}
              value={values.convictionDisposition}
              onChange={set('convictionDisposition')}
              required
              error={errors.convictionDisposition}
              autoComplete="off"
            />
          </div>
        )}
      </FormSection>

      <FormSection id="part-sign" number={5} title="Read and sign">
        <div className="max-w-measure text-prose text-ink-body">
          <p>{CERTIFICATION_TEXT}</p>
          <h4 className="mt-6 text-prose font-semibold text-ink">
            Probationary status of new employees
          </h4>
          <p className="mt-2">{PROBATIONARY_TEXT}</p>
        </div>

        <CheckboxField
          name="agreed"
          label={FIELD_LABELS.agreed}
          checked={values.agreed}
          onChange={set('agreed')}
          required
          error={errors.agreed}
        />

        <FieldGrid>
          <TextField
            name="signature"
            label={FIELD_LABELS.signature}
            value={values.signature}
            onChange={set('signature')}
            hint="Type your full legal name."
            required
            error={errors.signature}
            autoComplete="off"
          />
          <TextField
            name="signatureDate"
            label={FIELD_LABELS.signatureDate}
            type="date"
            value={values.signatureDate}
            onChange={set('signatureDate')}
            required
            error={errors.signatureDate}
            autoComplete="off"
          />
        </FieldGrid>

        <FileField
          name="resume"
          label={FIELD_LABELS.resume}
          file={resume}
          onChange={handleResume}
          accept={RESUME_ACCEPT}
          hint="Optional. PDF, Word, or plain text, up to 3 MB."
          error={resumeError}
        />
      </FormSection>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="border-t border-line-strong pt-8">
        {submitError && status !== 'submitting' && (
          <div
            role="alert"
            className="mb-6 border-l-2 border-danger bg-danger-surface px-5 py-4 text-base text-ink-body"
          >
            <p className="font-semibold text-danger-ink">{submitError} Please try again.</p>
            <p className="mt-1">
              Everything you entered is still here. If it keeps happening, call{' '}
              <a href={`tel:${PHONE_NUMBER}`} className="text-link whitespace-nowrap">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
        )}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={status === 'submitting'}
            aria-busy={status === 'submitting'}
            className="btn-primary min-w-[13rem] px-8 disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'submitting' ? 'Submitting…' : 'Submit Application'}
          </button>
          <p className="text-base text-ink-muted" aria-live="polite">
            {status === 'submitting' && 'Keep this page open until it is sent.'}
            {status !== 'submitting' && wrongCount > 0 && (
              <span className="font-semibold text-danger-ink">
                {wrongCount === 1 ? 'One answer' : `${wrongCount} answers`} still to fix.
              </span>
            )}
            {status !== 'submitting' && wrongCount === 0 && (
              <>
                Fields marked <span className="font-semibold text-accent-contrast">*</span> are
                required.
              </>
            )}
          </p>
        </div>
      </div>
    </form>
  );
}

export default ApplicationForm;
