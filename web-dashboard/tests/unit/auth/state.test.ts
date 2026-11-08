import { describe, it, expect, vi, beforeEach } from 'vitest';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

// Replace the Firebase setup with a fake auth and database object.
vi.mock('#lib/firebase.js', () => ({ auth: { name: 'fake-auth' }, db: { name: 'fake-db' } }));

// Replace Firebase's listener with a fake to mock testing without actually calling Firebase
vi.mock('firebase/auth', () => ({
    onAuthStateChanged: vi.fn()
}));

// Replace Firestore's functions with fakes so no real profile is read
vi.mock('firebase/firestore', () => ({
    doc: vi.fn(),
    getDoc: vi.fn()
}));

// Lets each test pretend Firebase has reported a sign-in or sign-out
let reportUser: (user: User | null) => Promise<void>;

// Pretends the user's profile document in Firestore contains this data, or doesn't exist if null
function fakeProfile(data: object | null) {
    vi.mocked(getDoc).mockResolvedValue({
        exists: () => data !== null,
        data: () => data
    } as never);
}

// Reset the mocks before each test to ensure they don't affect each other
beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();

    // When authState starts listening keep hold of its callback
    vi.mocked(onAuthStateChanged).mockImplementation((_auth, callback) => {
        reportUser = callback as (user: User | null) => Promise<void>;
        return () => {};
    });
});

// Imports authState after the fakes above are set up
async function loadAuthState() {
    const module = await import('#lib/auth/state.svelte.js');
    return module.authState;
}

const user = { uid: 'u1', email: 'example@example.com' } as User; // Mock user object

describe('authState', () => {
    // Validate that the authState starts loading with no user
    it('starts loading with no user', async () => {
        const authState = await loadAuthState();

        expect(authState.loading).toBe(true);
        expect(authState.user).toBeNull();
        expect(authState.profile).toBeNull();
    });

    // Validate that the authState stores the user and loads their profile when Firebase reports a sign-in
    it('stores the user and their profile when someone signs in', async () => {
        const authState = await loadAuthState();
        fakeProfile({ forename: 'John', surname: 'Doe' });

        await reportUser(user);

        expect(doc).toHaveBeenCalledWith({ name: 'fake-db' }, 'users', 'u1');
        expect(authState.user).toEqual(user);
        expect(authState.profile).toEqual({ forename: 'John', surname: 'Doe' });
        expect(authState.loading).toBe(false);
    });

    // Validate that a signed-in user with no profile yet such as a Google user has a null profile
    it('has no profile when the user has not got one yet', async () => {
        const authState = await loadAuthState();
        fakeProfile(null);

        await reportUser(user);

        expect(authState.profile).toBeNull();
        expect(authState.profileComplete).toBe(false);
        expect(authState.loading).toBe(false);
    });

    // Validate that a failed profile load is treated as no profile, rather than getting stuck loading
    it('has no profile when the profile cannot be loaded', async () => {
        const authState = await loadAuthState();
        vi.mocked(getDoc).mockRejectedValue(new Error('permission denied'));

        await reportUser(user);

        expect(authState.profile).toBeNull();
        expect(authState.loading).toBe(false);
    });

    // Validate that the profile only counts as complete once onboarding has been finished
    it.each([
        ['not complete before onboarding', { forename: 'John' }, false],
        ['complete after onboarding', { forename: 'John', onboardedAt: 'now' }, true]
    ])('marks the profile as %s', async (_, profile, expected) => {
        const authState = await loadAuthState();
        fakeProfile(profile);

        await reportUser(user);

        expect(authState.profileComplete).toBe(expected);
    });

    // Validate that refreshProfile loads the latest profile, e.g. after onboarding saves it
    it('loads the latest profile when refreshed', async () => {
        const authState = await loadAuthState();
        fakeProfile({ forename: 'John' });
        await reportUser(user);

        fakeProfile({ forename: 'John', onboardedAt: 'now' });
        await authState.refreshProfile();

        expect(authState.profileComplete).toBe(true);
    });

    // Validate that the authState has no user or profile when Firebase reports no one is signed in
    it('has no user or profile when nobody is signed in', async () => {
        const authState = await loadAuthState();

        await reportUser(null);

        expect(authState.user).toBeNull();
        expect(authState.profile).toBeNull();
        expect(getDoc).not.toHaveBeenCalled();
        expect(authState.loading).toBe(false);
    });
});