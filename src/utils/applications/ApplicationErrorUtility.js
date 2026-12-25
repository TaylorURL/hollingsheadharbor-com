import { EMPLOYER_FIELDS, EMPLOYER_SLOTS } from '../../constants/applications/ApplicationConstants';
import {
  EMPLOYER_LABELS,
  FIELD_LABELS,
  PARTS,
} from '../../constants/applications/ApplicationFormConstants';

export function employerBlockTitle(index) {
  return index === 0 ? 'Most recent employer' : `Previous employer ${index + 1}`;
}

const EMPLOYER_ERROR_KEYS = Array.from({ length: EMPLOYER_SLOTS }, (_, index) =>
  EMPLOYER_FIELDS.map((field) => `employer${index}.${field.name}`)
).flat();

const TOP_LEVEL_KEYS = Object.keys(FIELD_LABELS);
const HISTORY_START = TOP_LEVEL_KEYS.indexOf('physicalExam');

// Employment history comes between the contact and personal history sections on the form.
export const ERROR_ORDER = [
  ...TOP_LEVEL_KEYS.slice(0, HISTORY_START),
  ...EMPLOYER_ERROR_KEYS,
  ...TOP_LEVEL_KEYS.slice(HISTORY_START),
];

// Error keys use a dot; element ids use a dash so they work as link anchors.
export function anchorId(errorKey) {
  return `field-${errorKey.replace('.', '-')}`;
}

export function labelForError(errorKey) {
  const employer = errorKey.match(/^employer(\d+)\.(.+)$/);
  if (!employer) return FIELD_LABELS[errorKey] ?? errorKey;
  return `${employerBlockTitle(Number(employer[1]))}: ${EMPLOYER_LABELS[employer[2]]}`;
}

const CONTACT_START = TOP_LEVEL_KEYS.indexOf('firstName');
const SIGN_START = TOP_LEVEL_KEYS.indexOf('agreed');

export function partOf(errorKey) {
  const position = TOP_LEVEL_KEYS.indexOf(errorKey);
  if (position === -1) return 2;
  if (position < CONTACT_START) return 0;
  if (position < HISTORY_START) return 1;
  return position < SIGN_START ? 3 : 4;
}

/* `left` counts what still stops the form from being sent; `wrong` counts the messages the
   last attempt left on screen. */
export function partProgress(unanswered, errors) {
  const count = (keys, index) => keys.filter((key) => partOf(key) === index).length;
  return PARTS.map((part, index) => ({
    ...part,
    left: count(Object.keys(unanswered), index),
    wrong: count(Object.keys(errors), index),
  }));
}
