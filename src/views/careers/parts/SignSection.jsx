import { CheckboxField } from './CheckboxField';
import { FieldGrid } from './FieldGrid';
import { FileField } from './FileField';
import { FormSection } from './FormSection';
import { TextField } from './TextField';
import {
  CERTIFICATION_TEXT,
  PROBATIONARY_TEXT,
  RESUME_ACCEPT,
} from '../../../constants/applications/ApplicationConstants';
import { FIELD_LABELS } from '../../../constants/applications/ApplicationFormConstants';

export function SignSection({ values, errors, set, resume, resumeError, onResume }) {
  return (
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
        onChange={onResume}
        accept={RESUME_ACCEPT}
        hint="Optional. PDF, Word, or plain text, up to 3 MB."
        error={resumeError}
      />
    </FormSection>
  );
}
