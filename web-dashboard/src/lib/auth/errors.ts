import {FirebaseError} from 'firebase/app'
import  { messages } from './errors.types.js'

/**
 * Returns a friendly error message based on the provided FirebaseError.
 * @param error The FirebaseError object to extract the error message from.
 * @returns A string containing the user-friendly error message.
 */
export function getErrorMessage(error: unknown): string {
    if (error instanceof FirebaseError && error.code in messages ) {
        return messages[error.code];
    }

    // Cloud Functions send their own friendly messages
    if (error instanceof FirebaseError && error.code.startsWith('functions/') && error.code !== 'functions/internal') {
        return error.message;
    }

    return 'Something went wrong. Please try again.';
}