import {FirebaseError} from 'firebase/app'

const messages: Record<string, string> = {
    // Own error codes and their user friendly messages
    'validation/missing-email': 'Please enter your email address.',
    'validation/missing-password': 'Please enter your password.',
    'validation/missing-both': 'Please enter your email and password.',

    // Firebase Authentication error codes and their user friendly messages
    'auth/invalid-credential': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/wrong-password': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/user-not-found': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/email-already-in-use': 'The email address is already in use by another account.',
    'auth/invalid-email': 'The email address is not valid.',
    'auth/weak-password': 'The password is too weak. Please choose a stronger password.',
    'auth/passwords-do-not-match': 'The passwords do not match. Please ensure both password fields are identical.',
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
 * Validates the sign-in form inputs for email and password.
 * @param email user entered email address
 * @param password user entered password
 * @returns A string containing the validation error message, or an empty string if inputs are valid.
 */
export function validateSignIn(email: string, password: string): string {
    const hasEmail = email.trim() !== '';
    const hasPassword = password !== '';

    if (!hasEmail && !hasPassword) return messages['validation/missing-both'];
    if (!hasEmail) return messages['validation/missing-email'];
    if (!hasPassword) return messages['validation/missing-password'];

    return '';
}