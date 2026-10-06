import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from "#lib/firebase.js";

/**
 * State management class for authentication state, tracks the current user and loading status.
 */
class AuthState {
    user = $state<User | null>(null);
    loading = $state(true);

    constructor() {
        onAuthStateChanged(auth, (firebaseUser) => {
            this.user = firebaseUser;
            this.loading = false;
        });
    }
}

export const authState = new AuthState();

