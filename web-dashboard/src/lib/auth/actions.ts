import { createUserWithEmailAndPassword, GoogleAuthProvider, updateProfile, signInWithPopup, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from "#lib/firebase.js";
import type { OnboardingDetails } from "./actions.types.js";

export const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());

export const signInWithEmail = (email: string, password: string) => signInWithEmailAndPassword(auth, email, password);

export const logout = () => signOut(auth);

/**
 * Creates a new user with the given email and password, updates their profile with the provided forename and surname
 * and stores additional user information in Firestore.
 * @param forename User's first name
 * @param surname User's last name
 * @param email User's email address
 * @param password User's password
 */
export async function signUpWithEmail(forename: string, surname: string, email: string, password: string) {
    const first = forename.trim();
    const last = surname.trim();

    const { user } = await createUserWithEmailAndPassword(auth, email, password); // Create a new user with email and password

    // Sets the name on the Auth account so email users match Google users who get one automatically
    await updateProfile(user, { displayName: `${first} ${last}` });

    // Store additional user information in Firestore
    await setDoc(doc(db, 'users', user.uid), {
        forename: first,
        surname: last,
        termsAcceptedAt: serverTimestamp(),
        createdAt: serverTimestamp()
    });
}

/**
 * Completes the onboarding process for a user by saving their onboarding details to Firestore.
 * @param details The onboarding details provided by the user, including forename, surname, date of birth, gender and phone number.
 * @param acceptingTerms True if the Google signup users are accepting the terms, false if the email signup user has already accepted the terms.
 * @throws Will throw an error if the user is not logged in.
 */
export async function completeOnboarding(details: OnboardingDetails, acceptingTerms: boolean) {
    const user = auth.currentUser;
    if (!user) throw new Error('User not found'); // If the user is not logged in, throw an error

    // Create a profile object with the provided onboarding details and a timestamp for when onboarding was completed
    const profile: Record<string, unknown> = {
        forename : details.forename.trim(),
        surname : details.surname.trim(),
        dateOfBirth : details.dateOfBirth,
        onboardedAt : serverTimestamp()
    };

    // Optional fields are only saved if they are completed, as Firestore rejects undefined values
    if (details.gender) profile.gender = details.gender;
    if (details.phone) profile.phone = details.phone.trim();

    // Google users have no profile yet, record their terms acceptance and creation time now
    if (acceptingTerms) {
        profile.termsAcceptedAt = serverTimestamp();
        profile.createdAt = serverTimestamp();
    }

    await setDoc(doc(db, 'users', user.uid), profile, { merge: true }); // Merge the new profile data with any existing data in Firestore
}