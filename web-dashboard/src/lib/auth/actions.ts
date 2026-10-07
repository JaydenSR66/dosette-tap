import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "#lib/firebase.js";

export const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());

export const signInWithEmail = (email: string, password: string) => signInWithEmailAndPassword(auth, email, password);

export const logout = () => signOut(auth);