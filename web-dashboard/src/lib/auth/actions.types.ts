import type {Gender} from "@shared/types";

export interface OnboardingDetails {
    forename: string;
    surname: string;
    dateOfBirth: string; // YYYY-MM-DD
    gender?: Gender;
    phone?: string;
}