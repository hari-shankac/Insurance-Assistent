import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const indianRegistrationValidator: ValidatorFn = (
  ctrl: AbstractControl
): ValidationErrors | null => {
  const pattern = /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/;
  return pattern.test(ctrl.value?.toUpperCase()) ? null : { invalidReg: true };
};

export const manufacturingYearValidator: ValidatorFn = (
  ctrl: AbstractControl
): ValidationErrors | null => {
  const year = parseInt(ctrl.value);
  if (isNaN(year) || year < 2000 || year > new Date().getFullYear()) {
    return { invalidYear: true };
  }
  return null;
};

export const indianMobileValidator: ValidatorFn = (
  ctrl: AbstractControl
): ValidationErrors | null => {
  return /^[6-9]\d{9}$/.test(ctrl.value) ? null : { invalidMobile: true };
};

export const drivinglicenceValidator: ValidatorFn = (
  ctrl: AbstractControl
): ValidationErrors | null => {
  return /^[A-Z]{2}\d{2,13}$/.test(ctrl.value?.toUpperCase())
    ? null : { invalidDL: true };
};

// Maps error keys → human-readable assistant messages
export const FIELD_ERROR_MESSAGES: Record<string, string> = {
  required: 'This field is required. Please fill it in before continuing.',
  invalidReg: 'Registration format looks wrong. Expected format: PB10AB1234 — 2 state letters, 2 district digits, 1-2 letters, 4 digits.',
  invalidYear: 'Year must be between 2000 and the current year. Example: 2020.',
  invalidMobile: 'Mobile must be 10 digits starting with 6, 7, 8 or 9. No country code needed.',
  invalidDL: 'Driving licence format not recognised. Expected: 2 state letters + district + year + number. Example: PB1320240012345.',
  min: 'Value is too low. Please check the minimum allowed.',
  max: 'Value is too high. Please check the maximum allowed.',
  pattern: 'The value entered doesn\'t match the expected format.',
  invalidFullName: 'Only letters and spaces are allowed. Numbers and special characters are not permitted.',
};