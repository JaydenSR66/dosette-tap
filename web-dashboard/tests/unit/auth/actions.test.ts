import {describe, it, expect, beforeEach, vi} from 'vitest';
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { signInWithGoogle, signInWithEmail, logout } from '#lib/auth/actions.js';

const fakeAuth = { name: 'fake-auth' };

// Replace the Firebase setup with a fake auth object
vi.mock('#lib/firebase.js', () => ({ auth: { name: 'fake-auth' } }));

// Replace Firebase's sign-in functions with fakes to mock testing without actually calling Firebase.
vi.mock('firebase/auth', () => ({
    GoogleAuthProvider: vi.fn(),
    signInWithPopup: vi.fn(),
    signInWithEmailAndPassword: vi.fn(),
    signOut: vi.fn()
}));

// Reset the mocks before each test to ensure they don't affect each other
beforeEach(() => {
    vi.resetAllMocks();
});

// Validate that the Google sign-in pop-up is opened with the correct provider.
describe('signInWithGoogle', () => {
    it('opens the Google sign-in pop-up', async () => {
        await signInWithGoogle();

        expect(signInWithPopup).toHaveBeenCalledWith(fakeAuth, expect.any(GoogleAuthProvider));
    });
});

// Validate that the email and password are passed to Firebase unchanged.
describe('signInWithEmail', () => {
    // Checks the email and password are passed to Firebase unchanged
    it('signs in with the email and password given', async () => {
        await signInWithEmail('example@example.com', '123');

        expect(signInWithEmailAndPassword).toHaveBeenCalledWith(fakeAuth, 'example@example.com', '123');
    });
});

// Validate that the user is signed out correctly.
describe('logout', () => {
    it('signs the user out', async () => {
        await logout();

        expect(signOut).toHaveBeenCalledWith(fakeAuth);
    });
});