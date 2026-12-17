import type { Gender } from '@shared/types';

// Email and password, used for both signing in and creating an account
export interface Credentials {
    email: string;
    password: string;
}

// The sign-up form adds a second password box to catch typos
export interface SignUpDetails extends Credentials {
    confirmPassword: string;
}

// Details collected during onboarding
export interface ProfileDetails {
    forename: string;
    surname: string;
    dateOfBirth: string; // YYYY-MM-DD
    gender?: Gender;
    phone?: string;
}