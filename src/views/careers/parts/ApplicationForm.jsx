import { useEffect, useRef, useState } from 'react';
import { ContactSection } from './ContactSection';
import { EmployerBlock } from './EmployerBlock';
import { EmploymentHistory } from './EmploymentHistory';
import { ErrorSummary } from './ErrorSummary';
import { FormProgress } from './FormProgress';
import { FormSection } from './FormSection';
import { PersonalHistorySection } from './PersonalHistorySection';
import { PositionSection } from './PositionSection';
import { SignSection } from './SignSection';
import { SuccessPanel } from './SuccessPanel';
import {
  APPLICATION_ENDPOINT,
  EMPLOYER_SLOTS,
  MAX_RESUME_BYTES,
} from '../../../constants/applications/ApplicationConstants';
import { INITIAL_VALUES, PARTS } from '../../../constants/applications/ApplicationFormConstants';
import { PHONE_DISPLAY, PHONE_NUMBER } from '../../../constants/companies/CompanyConstants';
import { partProgress } from '../../../utils/applications/ApplicationErrorUtility';
import { emptyEmployer } from '../../../utils/applications/EmployerUtility';
import { validate } from '../../../utils/applications/ApplicationValidationUtility';

function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('The file could not be read.'));
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.readAsDataURL(file);
  });
}

const PART_IDS = PARTS.map((part) => part.id);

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
    /* The built page's copy takes no input: the app replaces it, which would lose an answer typed
       early, and a submit before then would put the answers in the address. */
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      inert={import.meta.env.SSR}
      noValidate
      className="space-y-7 lg:space-y-14"
    >
      <FormProgress
        parts={partProgress(validate(values, employers), errors)}
        ids={PART_IDS}
        slot={progressSlot}
      />
      <ErrorSummary ref={summaryRef} errors={errors} />

      {/* An answer changed during the send would be missing from the application already on its way. */}
      <fieldset disabled={status === 'submitting'} className="min-w-0 space-y-7 lg:space-y-14">
        <PositionSection values={values} errors={errors} set={set} />

        <ContactSection values={values} errors={errors} set={set} />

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

        <PersonalHistorySection values={values} errors={errors} set={set} />

        <SignSection
          values={values}
          errors={errors}
          set={set}
          resume={resume}
          resumeError={resumeError}
          onResume={handleResume}
        />
      </fieldset>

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
