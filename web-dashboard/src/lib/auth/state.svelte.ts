import {onAuthStateChanged, type User} from 'firebase/auth';
import {doc, getDoc} from 'firebase/firestore';
import type {UserProfile} from '@shared/types';
import {auth, db} from "#lib/firebase.js";

/**
 * State management class for authentication state, tracks the current user, their profile and loading status.
 */
class AuthState {
    user = $state<User | null>(null);
    profile = $state<UserProfile | null>(null);
    loading = $state(true);

    // The user's profile is complete once onboarding has been finished
    profileComplete = $derived(!!this.profile?.onboardedAt);

    // The details step of onboarding is done once the date of birth has been saved
    hasProfileDetails = $derived(!!this.profile?.dateOfBirth);

    constructor() {
        onAuthStateChanged(auth, async (firebaseUser) => {
            this.loading = true;
            this.user = firebaseUser;
            await this.refreshProfile();
            this.loading = false;
        });
    }

    /**
     * Refreshes the user's profile from Firestore. If the user is not logged in, the profile is set to null.
     * If the user is logged in but the profile does not exist, the profile is also set to null.
     */
    async refreshProfile() {
        if (!this.user) {
            this.profile = null;
            return;
        }

        try {
            const profileDoc = await getDoc(doc(db, 'users', this.user.uid));
            this.profile = profileDoc.exists() ? (profileDoc.data() as UserProfile) : null;
        } catch {
            this.profile = null;
        }
    }
}

export const authState = new AuthState();
