import { FieldGrid } from './FieldGrid';
import { SelectField } from './SelectField';
import { TextField } from './TextField';
import { US_STATES } from '../../../constants/applications/ApplicationConstants';
import { EMPLOYER_LABELS } from '../../../constants/applications/ApplicationFormConstants';
import { employerBlockTitle } from '../../../utils/applications/ApplicationErrorUtility';
import { formatPhone } from '../../../utils/applications/ApplicationFormatUtility';

export function EmployerBlock({ index, employer, errors, onChange, action }) {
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
