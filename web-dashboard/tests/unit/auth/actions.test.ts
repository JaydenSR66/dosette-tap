import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword,
    signOut,
    createUserWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { signInWithGoogle, signInWithEmail, logout, signUpWithEmail } from '#lib/auth/actions.js';

const fakeAuth = { name: 'fake-auth' };
const fakeDb = { name: 'fake-db' };

// Replace the Firebase setup with a fake auth and database object
vi.mock('#lib/firebase.js', () => ({ auth: { name: 'fake-auth' }, db: { name: 'fake-db' } }));

// Replace Firebase's sign-in functions with fakes to mock testing without actually calling Firebase.
vi.mock('firebase/auth', () => ({
    GoogleAuthProvider: vi.fn(),
    signInWithPopup: vi.fn(),
    signInWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(),
    updateProfile: vi.fn()
}));

// Replace Firestore's functions with fakes so nothing is saved to a real database.
vi.mock('firebase/firestore', () => ({
    doc: vi.fn(),
    setDoc: vi.fn(),
    serverTimestamp: vi.fn(() => 'now')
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
        await signInWithEmail({email: 'example@example.com', password: '123'});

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

// Validate that a new account is created and the profile is saved to Firestore.
// Validate that a new account is created, with the profile left for onboarding
describe('signUpWithEmail', () => {
    // Checks the account is created with the email and password
    it('creates the account with the email and password', async () => {
        await signUpWithEmail({ email: 'johndoe@example.com', password: 'password123' });

        expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(fakeAuth, 'johndoe@example.com', 'password123');
    });

    // Checks no profile is saved, as names are now collected during onboarding
    it('does not save a profile', async () => {
        vi.mocked(createUserWithEmailAndPassword).mockResolvedValue({ user: { uid: 'user-1' } } as never);

        await signUpWithEmail({ email: 'johndoe@example.com', password: 'password123' });

        expect(setDoc).not.toHaveBeenCalled();
    });
});