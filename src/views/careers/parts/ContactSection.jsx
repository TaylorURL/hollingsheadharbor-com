import { FieldGrid } from './FieldGrid';
import { FormSection } from './FormSection';
import { SelectField } from './SelectField';
import { TextField } from './TextField';
import { EDUCATION_OPTIONS, US_STATES } from '../../../constants/applications/ApplicationConstants';
import { FIELD_LABELS } from '../../../constants/applications/ApplicationFormConstants';
import { formatPhone, formatSsn } from '../../../utils/applications/ApplicationFormatUtility';

export function ContactSection({ values, errors, set }) {
  return (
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
  );
}
