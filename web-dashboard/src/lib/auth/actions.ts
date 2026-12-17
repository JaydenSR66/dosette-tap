import { createUserWithEmailAndPassword, GoogleAuthProvider, updateProfile, signInWithPopup, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from "#lib/firebase.js";
import type { Credentials, ProfileDetails } from './auth.types.js';

export const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());

export const signInWithEmail = ({ email, password }: Credentials) => signInWithEmailAndPassword(auth, email, password);

export const logout = () => signOut(auth);

export const signUpWithEmail = ({ email, password }: Credentials) => createUserWithEmailAndPassword(auth, email, password);

/**
 * Saves the user's profile details to Firestore and sets their name on their Auth account.
 * @param details The profile details provided by the user, including forename, surname, date of birth, gender and phone number.
 * @param isNewProfile True if the user has no profile yet, so the creation time is recorded.
 * @throws Will throw an error if the user is not logged in.
 */
export async function saveProfileDetails(details: ProfileDetails, isNewProfile: boolean) {
    const user = auth.currentUser;
    if (!user) throw new Error('User not found'); // If the user is not logged in, throw an error

    const forename = details.forename.trim();
    const surname = details.surname.trim();

    // Set the name on the Auth account so the header shows it, as sign-up no longer asks for it
    await updateProfile(user, { displayName: `${forename} ${surname}` });

    // Create a profile object with the provided profile details
    const profile: Record<string, unknown> = {
        forename,
        surname,
        dateOfBirth: details.dateOfBirth,
        gender: details.gender
    };

    // Optional fields are only saved if they are completed, as Firestore rejects undefined values
    if (details.phone) profile.phone = details.phone.trim();

    // Everyone accepts the terms during onboarding
    profile.termsAcceptedAt = serverTimestamp();

    // New users don't have a profile yet, so we record the creation time for them
    if (isNewProfile) profile.createdAt = serverTimestamp();

    await setDoc(doc(db, 'users', user.uid), profile, { merge: true }); // Merge the new profile data with any existing data in Firestore
}

/**
 * Marks onboarding as finished for the signed in user, so they are taken to the dashboard.
 * @throws an error if the user is not logged in.
 */
export async function completeOnboarding() {
    const user = auth.currentUser;
    if (!user) throw new Error('User not found'); // If the user is not logged in, throw an error

    await setDoc(doc(db, 'users', user.uid), { onboardedAt: serverTimestamp() }, { merge: true });
}