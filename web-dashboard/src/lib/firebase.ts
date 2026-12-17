import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';

// DosetteTap web app configuration
const firebaseConfig = {
	apiKey: 'AIzaSyAQ70NZQohIVLYsE6jhcKGLx4HNoZSVqa4',
	authDomain: 'dosette-tap.firebaseapp.com',
	projectId: 'dosette-tap',
	storageBucket: 'dosette-tap.firebasestorage.app',
	messagingSenderId: '1003656502311',
	appId: '1:1003656502311:web:9ec0b2343cbc5123ae0202'
};

// Initialise Firebase and the services we use
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app, 'europe-west2');

// Use the local emulators while developing
if (import.meta.env.DEV) {
	connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
	connectFirestoreEmulator(db, '127.0.0.1', 8080);
	connectFunctionsEmulator(functions, '127.0.0.1', 5001);
}