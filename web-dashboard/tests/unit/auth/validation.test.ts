import { describe, it, expect } from 'vitest';
import { validateSignIn, validateSignUp } from '#lib/auth/validation.js';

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
        email: 'johndoe@example.com',
        password: 'password123',
        confirmPassword: 'password123',
    };

    // Validate sign-up form inputs for when everything is filled in correctly.
    it('Returns no error when everything is filled in correctly', () => {
        expect(validateSignUp(valid)).toBe('');
    });

    // Validate that each invalid field returns the correct error message.
    it.each([
        ['the email is blank', { email: '' }, 'Please enter your email address.'],
        ['the email has no @', { email: 'example' }, 'Please enter a valid email address.'],
        ['the password is blank', { password: '', confirmPassword: '' }, 'Please enter your password.'],
        ['the password is too short', { password: 'short', confirmPassword: 'short' }, 'Your password must be at least 8 characters.'],
        ['the passwords do not match', { confirmPassword: 'different1' }, 'The passwords do not match. Please ensure both password fields are identical.']
    ])('Returns an error when %s', (_, change, expected) => {
        expect(validateSignUp({ ...valid, ...change })).toBe(expected);
    });
});