import { ChoiceField } from './ChoiceField';
import { FieldGrid } from './FieldGrid';
import { FormSection } from './FormSection';
import { TextField } from './TextField';
import { POSITION_OPTIONS } from '../../../constants/applications/ApplicationConstants';
import { FIELD_LABELS } from '../../../constants/applications/ApplicationFormConstants';

export function PositionSection({ values, errors, set }) {
  return (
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
  );
}
