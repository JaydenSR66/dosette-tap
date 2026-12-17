// Shared data types for the web-dashboard and Cloud Functions.

// Browser and Admin SDK Timestamp.
export interface Timestamp {
    seconds: number;
    nanoseconds: number;
    toDate(): Date;
}

export type Role = 'primary' | 'carer' | 'patient';
export type Gender = 'female' | 'male' | 'other' | 'prefer-not-to-say';

// users/{uid}, extra profile details
export interface UserProfile {
    forename: string;
    surname: string;
    dateOfBirth: string; // YYYY-MM-DD
    gender: Gender;
    phone?: string; // carers only
    termsAcceptedAt: Timestamp;
    onboardedAt?: Timestamp;
    createdAt: Timestamp;
}

export interface Medication {
    name: string;
    dmdCode?: string; // NHS dm+d code
    quantity: number; // number of capsules per dose
}

// One dose time in a patient's schedule
export interface ScheduledDose {
    id: string;
    time: string; // Time in HH:mm format
    days: number[]; // Days of the week (0=Sunday, 6=Saturday) when this dose is scheduled
    medications: Medication[]; // List of medications for this dose
}

// patients/{patientId}, the people taking the medication. They have a schedule of doses, and can have carers who are notified if they miss a dose.
export interface Patient {
    forename: string;
    surname: string;
    dateOfBirth: string; // YYYY-MM-DD
    schedule: ScheduledDose[];
    alerts: AlertSettings;
    readerId?: string; // added when the reader unit is claimed
    watchId?: string; // added when the watch is paired
    tagUid?: string; // added when the NFC tag is registered
    createdBy: string;
    createdAt: Timestamp;
    consentConfirmedBy: string;
    consentConfirmedAt: Timestamp;
}

// How long to wait before reminding and alerting carers
export interface AlertSettings {
    remindAfterMinutes: number;
    escalateAfterMinutes: number;
}

// patients/{patientId}/members/{uid}, links a user to a patient
export interface Member {
    role: Role;
    relationship?: string; // carers only
    receiveEscalationAlerts?: boolean; // carers only
    receiveTakenAlerts?: boolean; // carers only
    joinedAt: Timestamp
}

// invites/{code}
export interface Invite {
    patientId: string;
    role: 'carer' | 'patient';
    createdBy: string;
    expiresAt: Timestamp;
    usedBy?: boolean;
}

export type DoseStatus = 'pending' | 'taken' | 'missed';

// patients/{patientId}/doses/{doseId}, one per due dose
export interface DoseRecord {
    scheduledDoseId: string;
    dueAt: Timestamp;
    escalatedAt: Timestamp;
    status: DoseStatus;
    takenAt?: Timestamp;
    tapEventId?: string;
}

export type TapResult = 'confirmed' | 'repeat' | 'unscheduled';

// patients/{patientId}/taps/{tapId}, every tap, even unmatched ones
export interface TapEvent {
    readerId: string;
    tagUid: string;
    tappedAt: Timestamp;
    result: TapResult;
    doseId?: string;
}