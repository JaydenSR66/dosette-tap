import {describe, it, expect, vi, beforeEach} from 'vitest';
import {onAuthStateChanged, type User} from 'firebase/auth';

// Replace the Firebase setup with a fake auth object.
vi.mock('#lib/firebase.js', () => ({auth: {name: 'fake-auth'}}));

// Replace Firebase's listener with a fake to mock testing without actually calling Firebase
vi.mock('firebase/auth', () => ({
    onAuthStateChanged: vi.fn()
}));

// Lets each test pretend Firebase has reported a sign-in or sign-out
let reportUser: (user: User | null) => void;

// Reset the mocks before each test to ensure they don't affect each other
beforeEach(() => {
    vi.resetModules();

    // When authState starts listening keep hold of its callback
    vi.mocked(onAuthStateChanged).mockImplementation((_auth, callback) => {
        reportUser = callback as (user: User | null) => void;
        return () => {
        };
    });
});

// Imports authState after the fakes above are set up
async function loadAuthState() {
    const module = await import('#lib/auth/state.svelte.js');
    return module.authState;
}

describe('authState', () => {
    // Validate that the authState starts loading with no user
    it('starts loading with no user', async () => {
        const authState = await loadAuthState();

        expect(authState.loading).toBe(true);
        expect(authState.user).toBeNull();
    });

    // Validate that the authState stores the user when Firebase reports a sign-in
    it('stores the user when someone signs in', async () => {
        const authState = await loadAuthState();
        const user = {uid: 'u1', email: 'example@example.com'} as User; // Mock user object

        reportUser(user);

        expect(authState.user).toEqual(user);
        expect(authState.loading).toBe(false);
    });

    // Validate that the authState has no user when Firebase reports no one is signed in
    it('has no user when nobody is signed in', async () => {
        const authState = await loadAuthState();

        reportUser(null);

        expect(authState.user).toBeNull();
        expect(authState.loading).toBe(false);
    });
});