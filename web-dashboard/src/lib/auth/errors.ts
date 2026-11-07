import {FirebaseError} from 'firebase/app'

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

export interface SignInDetails {
    email: string;
    password: string;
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

export interface SignUpDetails {
    forename: string;
    surname: string;
    email: string;
    password: string;
    confirmPassword: string;
    termsAccepted: boolean;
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