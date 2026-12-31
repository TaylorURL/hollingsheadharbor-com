import { ChoiceField } from './ChoiceField';
import { FieldGrid } from './FieldGrid';
import { FormSection } from './FormSection';
import { TextAreaField } from './TextAreaField';
import { TextField } from './TextField';
import { FIELD_LABELS } from '../../../constants/applications/ApplicationFormConstants';

export function PersonalHistorySection({ values, errors, set }) {
  return (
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
  );
}
