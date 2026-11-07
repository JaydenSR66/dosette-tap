import { createUserWithEmailAndPassword, GoogleAuthProvider, updateProfile, signInWithPopup, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from "#lib/firebase.js";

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