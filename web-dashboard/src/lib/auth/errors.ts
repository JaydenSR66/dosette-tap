import {FirebaseError} from 'firebase/app'

const messages: Record<string, string> = {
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