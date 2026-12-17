import {onCall, HttpsError} from "firebase-functions/v2/https";
import {getFirestore, FieldValue} from "firebase-admin/firestore";
import type {Invite} from "../../shared/types";

// Invite codes are 8 capital letters or numbers
const inviteCodePattern = /^[A-Z0-9]{8}$/;

// One message for every bad code, so it doesn't reveal which codes exist
const invalidCodeMessage = "This invite code is invalid or has expired.";

/**
 * Lets a signed in user join a patient using an invite code.
 * The invite is checked, the user is added as a member and the invite is marked
 * as used
 */
export const joinWithInvite = onCall(async (request) => {
  // Only signed in users can join a patient
  const uid = request.auth?.uid;
  if (!uid) {
    throw new HttpsError("unauthenticated", "You must be signed in.");
  }

  // Check the code looks correct
  const code = String(request.data?.code ?? "").trim().toUpperCase();
  if (!inviteCodePattern.test(code)) {
    throw new HttpsError("invalid-argument", invalidCodeMessage);
  }

  const db = getFirestore();
  const inviteRef = db.collection("invites").doc(code);

  return db.runTransaction(async (transaction) => {
    const inviteDoc = await transaction.get(inviteRef);
    const invite = inviteDoc.data() as Invite | undefined;

    // The invite must exist be unused and not have expired
    const expired = invite && invite.expiresAt.toDate() < new Date();
    if (!invite || invite.usedBy || expired) {
      throw new HttpsError("not-found", invalidCodeMessage);
    }

    const memberRef = db.collection("patients").doc(invite.patientId)
      .collection("members").doc(uid);

    // Stop someone joining the same patient twice
    const memberDoc = await transaction.get(memberRef);
    if (memberDoc.exists) {
      throw new HttpsError(
        "already-exists", "You are already linked to this patient.");
    }

    // Add the user with the role the invite gives them and mark the invite used
    transaction.set(memberRef, {
      role: invite.role,
      joinedAt: FieldValue.serverTimestamp(),
    });
    transaction.update(inviteRef, {usedBy: uid});

    return {patientId: invite.patientId};
  });
});
