import type { Patient } from '@shared/types';

// A patient as shown in the dashboard, with their document ID so they can be opened, edited or deleted
export type PatientRecord = Patient & { id: string };

// A patient's basic details, entered when setting them up or editing them
export type PatientDetails = Pick<Patient, 'forename' | 'surname' | 'dateOfBirth'>;

// Changes to a patient's basic details, only the fields being changed need to be given
export type PatientDetailsUpdate = Partial<PatientDetails>;