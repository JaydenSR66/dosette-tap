import { describe, it, expect } from 'vitest';
import { FirebaseError } from 'firebase/app';
import { getErrorMessage, validateSignIn, validateSignUp } from '#lib/auth/errors.js';

describe('validateSignIn', () => {
    // Validate sign-in form inputs for when both email and password are blank.
    it('Returns an error message when both email and password are blank', () => {
        expect(validateSignIn({ email: '', password: '' })).toBe('Please enter your email and password.');
    });

    // Validate sign-in form inputs for when the email is blank.
    it('Returns an error message when the email is blank', () => {
        expect(validateSignIn({ email: '', password: '123' })).toBe('Please enter your email address.');
    });

    // Validate sign-in form inputs for when the password is blank.
    it('Returns an error message when the password is blank', () => {
        expect(validateSignIn({ email: 'example@example.com', password: '' })).toBe('Please enter your password.');
    });

    // Validate sign-in form inputs for when both email and password are filled in correctly.
    it('Returns no error when both are filled in', () => {
        expect(validateSignIn({ email: 'example@example.com', password: '123' })).toBe('');
    });
});

describe('validateSignUp', () => {
    // A correctly filled in form, each test below changes one field.
    const valid = {
        forename: 'John',
        surname: 'Doe',
        email: 'johndoe@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        termsAccepted: true
    };

    // Validate sign-up form inputs for when everything is filled in correctly.
    it('Returns no error when everything is filled in correctly', () => {
        expect(validateSignUp(valid)).toBe('');
    });

    // Validate that each invalid field returns the correct error message.
    it.each([
        ['the forename is blank', { forename: ' ' }, 'Please enter your forename.'],
        ['the surname is blank', { surname: ' ' }, 'Please enter your surname.'],
        ['the email is blank', { email: '' }, 'Please enter your email address.'],
        ['the email has no @', { email: 'example' }, 'Please enter a valid email address.'],
        ['the password is blank', { password: '', confirmPassword: '' }, 'Please enter your password.'],
        ['the password is too short', { password: 'short', confirmPassword: 'short' }, 'Your password must be at least 8 characters.'],
        ['the passwords do not match', { confirmPassword: 'different1' }, 'The passwords do not match. Please ensure both password fields are identical.'],
        ['the terms are not accepted', { termsAccepted: false }, 'You must agree to the Terms of Service and Privacy Policy.']
    ])('Returns an error when %s', (_, change, expected) => {
        expect(validateSignUp({ ...valid, ...change })).toBe(expected);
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
});