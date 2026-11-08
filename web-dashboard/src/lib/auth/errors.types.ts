export const messages: Record<string, string> = {
    // Own error codes and their user friendly messages
    'validation/missing-email': 'Please enter your email address.',
    'validation/missing-password': 'Please enter your password.',
    'validation/missing-both': 'Please enter your email and password.',
    'validation/missing-forename': 'Please enter your forename.',
    'validation/missing-surname': 'Please enter your surname.',
    'validation/missing-gender': 'Please select your gender, or choose "Prefer not to say".',
    'validation/invalid-email': 'Please enter a valid email address.',
    'validation/short-password': 'Your password must be at least 8 characters.',
    'validation/passwords-do-not-match': 'The passwords do not match. Please ensure both password fields are identical.',
    'validation/terms-not-accepted': 'You must agree to the Terms of Service and Privacy Policy.',
    'validation/missing-date-of-birth': 'Please enter your date of birth.',
    'validation/invalid-date-of-birth': 'Please enter a valid date of birth.',
    'validation/under-18': 'You must be 18 or over to use DosetteTap.',
    'validation/invalid-phone': 'Please enter a valid UK mobile number, e.g. 07700 900123.',

    // Firebase Authentication error codes and their user friendly messages
    'auth/invalid-credential': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/wrong-password': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/user-not-found': 'Incorrect credentials provided. Please check your login details and try again.',
    'auth/email-already-in-use': 'The email address is already in use by another account.',
    'auth/invalid-email': 'The email address is not valid.',
    'auth/weak-password': 'The password is too weak. Please choose a stronger password.',
    'auth/too-many-requests': 'Too many requests. Please try again later.',
    'auth/popup-closed-by-user': ''
}

export interface SignInDetails {
    email: string;
    password: string;
}

export interface SignUpDetails {
    forename: string;
    surname: string;
    email: string;
    password: string;
    confirmPassword: string;
    termsAccepted: boolean;
}