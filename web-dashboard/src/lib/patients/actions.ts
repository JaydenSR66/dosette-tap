import { collection, doc, writeBatch, serverTimestamp } from 'firebase/firestore';
import type { AlertSettings } from '@shared/types';
import { auth, db, functions } from '#lib/firebase.js';
import type { PatientDetails } from './patients.types.js';
import { httpsCallable } from 'firebase/functions';

// Default alert timings for a new patient, these can be changed later in the dashboard
const defaultAlerts: AlertSettings = { remindAfterMinutes: 15, escalateAfterMinutes: 60 };

// The joinWithInvite Cloud Function, it takes an invite code and returns the patient's ID
const joinWithInviteFunction = httpsCallable<{ code: string }, { patientId: string }>(functions, 'joinWithInvite');

/**
 * Creates a new patient and adds the signed in user as their primary carer.
 * Both are saved in one batch, so a patient is never created without an owner.
 * @param details The patient's forename, surname and date of birth.
 * @returns The ID of the new patient.
 * @throws an error if the user is not logged in.
 */
export async function createPatient(details: PatientDetails): Promise<string> {
    const user = auth.currentUser;
    if (!user) throw new Error('User not found'); // If the user is not logged in, throw an error

    const patientRef = doc(collection(db, 'patients')); // Firestore picks a new random ID
    const memberRef = doc(db, 'patients', patientRef.id, 'members', user.uid);

    const batch = writeBatch(db);

    // The new patient, with an empty schedule to be set up later in the dashboard
    batch.set(patientRef, {
        forename: details.forename.trim(),
        surname: details.surname.trim(),
        dateOfBirth: details.dateOfBirth,
        schedule: [],
        alerts: defaultAlerts,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        consentConfirmedBy: user.uid,
        consentConfirmedAt: serverTimestamp()
    });

    // Links the signed-in user to the patient as their primary carer
    batch.set(memberRef, {
        role: 'primary',
        joinedAt: serverTimestamp()
    });

    await batch.commit(); // Saves both together, if either fails then neither is saved
    return patientRef.id;
}

/**
 * Joins a patient using an invite code. The Cloud Function checks the code and adds the user as a member
 * @param code The invite code the user was given.
 * @returns The ID of the patient they joined.
 */
export async function joinWithInvite(code: string): Promise<string> {
    const result = await joinWithInviteFunction({ code: code.trim() });
    return result.data.patientId;
}