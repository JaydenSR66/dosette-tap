import { messages } from '#lib/auth/errors.types.js';
import { getAge } from '#lib/auth/validation.js';
import type { PatientDetails } from './patients.types.js';

/**
 * Validates a patient's details when setting them up.
 * @param details The patients forename, surname and date of birth.
 * @param consentConfirmed True if the user has confirmed the patient agreed to their medication being tracked.
 * @param today The current date to use for age calculation. Defaults to the current date if not provided.
 * @returns A string containing the validation error message or an empty string if inputs are valid.
 */
export function validatePatientDetails(details: PatientDetails, consentConfirmed: boolean, today: Date = new Date()): string {
    const { forename, surname, dateOfBirth } = details;

    if (!forename.trim()) return messages['validation/missing-patient-forename'];
    if (!surname.trim()) return messages['validation/missing-patient-surname'];
    if (!dateOfBirth) return messages['validation/missing-patient-date-of-birth'];

    // Make sure the date of birth is a real, sensible date
    const age = getAge(dateOfBirth, today);
    if (age < 0 || age > 120) return messages['validation/invalid-date-of-birth'];

    // The patient must have agreed to being tracked before they can be set up
    if (!consentConfirmed) return messages['validation/consent-not-confirmed'];

    return '';
}

/**
 * Validates an invite code before it is sent to be checked
 * @param code The invite code entered by the user
 * @returns A string with validation error message or an empty string if the code is entered
 */
export function validateInviteCode(code: string): string {
    if (!code.trim()) return messages['validation/missing-invite-code'];
    return '';
}