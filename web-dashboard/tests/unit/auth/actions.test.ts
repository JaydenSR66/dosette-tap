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

// Validate that a new account is created and the profile is saved to Firestore.
describe('signUpWithEmail', () => {
    // Checks the account is created, the name is set and the profile is saved with trimmed names
    it('creates the account, sets the name and saves the profile', async () => {
        const user = { uid: 'user-1' };
        vi.mocked(createUserWithEmailAndPassword).mockResolvedValue({ user } as never);
        vi.mocked(doc).mockReturnValue('user-doc' as never);

        // Call the function with names that have extra spaces to ensure they are trimmed
        await signUpWithEmail(' John ', ' Doe ', 'johndoe@example.com', 'password123');

        expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(fakeAuth, 'johndoe@example.com', 'password123');
        expect(updateProfile).toHaveBeenCalledWith(user, { displayName: 'John Doe' });
        expect(doc).toHaveBeenCalledWith(fakeDb, 'users', 'user-1');
        expect(setDoc).toHaveBeenCalledWith('user-doc', {
            forename: 'John', // Check the names are trimmed before saving
            surname: 'Doe',
            termsAcceptedAt: 'now',
            createdAt: 'now'
        });
    });

    // Checks that no profile is saved if Firebase refuses to create the account
    it('does not save a profile if the account cannot be created', async () => {
        vi.mocked(createUserWithEmailAndPassword).mockRejectedValue(new Error('email in use'));

        await expect(signUpWithEmail('John', 'Doe', 'johndoe@example.com', 'password123')).rejects.toThrow('email in use');
        expect(setDoc).not.toHaveBeenCalled();
    });
});