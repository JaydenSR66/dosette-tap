import type {Gender} from "@shared/types";

export interface ProfileDetails  {
    forename: string;
    surname: string;
    dateOfBirth: string; // YYYY-MM-DD
    gender?: Gender;
    phone?: string;
}