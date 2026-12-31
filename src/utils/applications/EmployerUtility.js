import { EMPLOYER_FIELDS } from '../../constants/applications/ApplicationConstants';

export function emptyEmployer() {
  return Object.fromEntries(EMPLOYER_FIELDS.map((field) => [field.name, '']));
}
