import {describe, it, expect} from 'vitest';
import {FirebaseError} from 'firebase/app';
import {getErrorMessage, validateSignIn} from '#lib/auth/errors.js';

describe('validateSignIn', () => {
    // Validate sign-in form inputs for when both email and password are blank.
    it('Returns an blank error message when both email and password are blank', () => {
        expect(validateSignIn('', '')).toBe('Please enter your email and password.');
    });

    // Validate sign-in form inputs for when the email is blank.
    it('Returns an error message when the email is blank', () => {
        expect(validateSignIn('', '123')).toBe('Please enter your email address.');
    });

    // Validate sign-in form inputs for when the password is blank.
    it('Returns an error message when the password is blank', () => {
        expect(validateSignIn('example@example.com', '')).toBe('Please enter your password.');
    });

    // Validate sign-in form inputs for when both email and password are filled in correctly.
    it('Returns no error when both are filled in', () => {
        expect(validateSignIn('example@example.com', '123')).toBe('');
    });
});

describe('validate getErrorMessage', () => {

    // Tests that the getErrorMessage function returns the correct user friendly messages for various Firebase error codes and handles unknown errors.
    it.each([
        ['auth/invalid-credential', 'Incorrect credentials provided. Please check your login details and try again.'],
        ['auth/wrong-password', 'Incorrect credentials provided. Please check your login details and try again.'],
        ['auth/user-not-found', 'Incorrect credentials provided. Please check your login details and try again.'],
        ['auth/email-already-in-use', 'The email address is already in use by another account.'],
        ['auth/invalid-email', 'The email address is not valid.'],
        ['auth/weak-password', 'The password is too weak. Please choose a stronger password.'],
        ['auth/passwords-do-not-match', 'The passwords do not match. Please ensure both password fields are identical.'],
        ['auth/too-many-requests', 'Too many requests. Please try again later.'],
        ['auth/popup-closed-by-user', '']
    ])('Maps %s to a friendly error message', (code, expected) => {
        expect(getErrorMessage(new FirebaseError(code, ''))).toBe(expected);
    });

    // Check that the error message for a wrong password and an unknown user are the same, as they should not reveal which one is incorrect.
    it('Returns the same error message for a wrong password and an unknown user', () => {
        const wrongPassword = getErrorMessage(new FirebaseError('auth/wrong-password', ''));
        const unknownUser = getErrorMessage(new FirebaseError('auth/user-not-found', ''));
        expect(wrongPassword).toBe(unknownUser);
    });

    // Check that the error is from firebase and that the code is not in the messages object, it should return a generic message.
    it('Returns a generic message for a Firebase error with an unknown code', () => {
        expect(getErrorMessage(new FirebaseError('auth/something-new', ''))).toBe(
            'Something went wrong. Please try again.'
        );
    });

    // Check that the error is not a Firebase error at all and could be a normal error, a string null or undefined, it should return a generic message.
    it.each([[new Error('unknown')], ['unknown error'], [null], [undefined]])(
        'Returns a generic message for a non-Firebase error',
        (err) => {
            expect(getErrorMessage(err)).toBe('Something went wrong. Please try again.');
        }
    );
})