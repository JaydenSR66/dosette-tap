import {FirebaseError} from 'firebase/app'
import type { SignInDetails, SignUpDetails } from './errors.types.js'
import type { ProfileDetails } from "#lib/auth/actions.types.js";

const messages: Record<string, string> = {
    // Own error codes and their user friendly messages
    'validation/missing-email': 'Please enter your email address.',
    'validation/missing-password': 'Please enter your password.',
    'validation/missing-both': 'Please enter your email and password.',
    'validation/missing-forename': 'Please enter your forename.',
    'validation/missing-surname': 'Please enter your surname.',
    'validation/invalid-email': 'Please enter a valid email address.',
    'validation/short-password': 'Your password must be at least 8 characters.',
    'validation/passwords-do-not-match': 'The passwords do not match. Please ensure both password fields are identical.',
    'validation/terms-not-accepted': 'You must agree to the Terms of Service and Privacy Policy.',

    // Firebase Authentication error codes and their user friendly messages
    'auth/invalid-credential': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/wrong-password': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/user-not-found': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/email-already-in-use': 'The email address is already in use by another account.',
    'auth/invalid-email': 'The email address is not valid.',
    'auth/weak-password': 'The password is too weak. Please choose a stronger password.',
    'auth/too-many-requests': 'Too many requests. Please try again later.',
    'auth/popup-closed-by-user': ''
}

/**
 * Returns a friendly error message based on the provided FirebaseError.
 * @param error The FirebaseError object to extract the error message from.
 * @returns A string containing the user-friendly error message.
 */
export function getErrorMessage(error: unknown): string {
    if (error instanceof FirebaseError && error.code in messages ) {
        return messages[error.code];
    }
    return 'Something went wrong. Please try again.';
}

/**
 * Validates the sign-in form inputs.
 * @param details The details entered in the sign-in form.
 * @returns A string containing the validation error message, or an empty string if inputs are valid.
 */
export function validateSignIn(details: SignInDetails): string {
    const { email, password } = details;
    const hasEmail = email.trim() !== '';
    const hasPassword = password.trim() !== '';

    if (!hasEmail && !hasPassword) return messages['validation/missing-both'];
    if (!hasEmail) return messages['validation/missing-email'];
    if (!hasPassword) return messages['validation/missing-password'];

    return '';
}

/**
 * Validates the sign-up form inputs.
 * @param details The details entered in the sign-up form.
 * @returns A string containing the validation error message or an empty string if inputs are valid.
 */
export function validateSignUp(details: SignUpDetails): string {
    const {forename, surname, email, password, confirmPassword, termsAccepted } = details;
    const hasForename = forename.trim() !== '';
    const hasSurname = surname.trim() !== '';
    const hasEmail = email.trim() !== '';

    if (!hasForename) return messages['validation/missing-forename'];
    if (!hasSurname) return messages['validation/missing-surname'];
    if (!hasEmail) return messages['validation/missing-email'];
    if (!email.includes('@')) return messages['validation/invalid-email'];
    if (!password) return messages['validation/missing-password'];
    if (password.length < 8) return messages['validation/short-password'];
    if (password !== confirmPassword) return messages['validation/passwords-do-not-match'];
    if (!termsAccepted) return messages['validation/terms-not-accepted'];

    return '';
}

/**
 * Calculates the age of a user based on their date of birth.
 * @param dateOfBirth The user's date of birth in the format YYYY-MM-DD.
 * @param currentDate The current date to use for age calculation. Defaults to the current date if not provided.
 * @returns The calculated age of the user.
 */
export function getAge(dateOfBirth: string, currentDate: Date = new Date()): number {
    // Split the date of birth string into year, month, and day components and convert them to numbers
    const [year, month, day ] = dateOfBirth.split('-').map(Number);

    let age = currentDate.getFullYear() - year; // Calculate the initial age by subtracting the birth year from the current year

    // Check if the user has had their birthday this year. If not, subtract one from the age.
    const hadBirthdayThisYear = currentDate.getMonth() + 1 > month || (currentDate.getMonth() + 1 === month && currentDate.getDate() >= day);
    if (!hadBirthdayThisYear) {
        age--;
    }

    return age;
}

/**
 * Validates the profile details provided by the user during onboarding.
 * @param details The profile details provided by the user, forename, surname, date of birth, gender and phone number.
 * @param needsTerms True if the user needs to accept the terms, false if they have already accepted them.
 * @param termsAccepted True if the user has accepted the terms, false if they have not.
 * @param today The current date to use for age calculation. Defaults to the current date if not provided.
 * @returns A string containing the validation error message or an empty string if inputs are valid.
 */
export function validateProfileDetails(details: ProfileDetails, needsTerms: boolean, termsAccepted: boolean, today: Date = new Date()) {
    const { forename, surname, dateOfBirth, phone } = details;

    // Validate that the forename, surname, and date of birth are provided and valid
    if (!forename.trim()) return messages['validation/missing-forename'];
    if (!surname.trim()) return messages['validation/missing-surname'];
    if (dateOfBirth === '') return messages['validation/missing-date-of-birth'];

    // Ensure the date of birth is in the correct format and is a valid age
    const age = getAge(dateOfBirth, today);
    if (age < 0 || age > 120) return messages['validation/invalid-date-of-birth'];
    if (age < 18) return messages['validation/under-18'];

    // Phone number is optional, but if provided it must be a valid UK mobile number starting with 07 and 11 digits long
    if (phone && !/^07\d{9}$/.test(phone.replace(/\s+/g, ''))) return messages['validation/invalid-phone'];

    // If Google users are onboarding, they must accept the terms. If they haven't, return an error message.
    if (needsTerms && !termsAccepted) return messages['validation/terms-not-accepted'];

    return '';
}