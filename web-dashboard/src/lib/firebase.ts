import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

// Dosetta Tap web app configuration
const firebaseConfig = {
	apiKey: 'AIzaSyBLCyJ4J1l7wZwXTAQZWgG25N9zoV8gOow',
	authDomain: 'dosetta-tap.firebaseapp.com',
	projectId: 'dosetta-tap',
	storageBucket: 'dosetta-tap.firebasestorage.app',
	messagingSenderId: '831728696798',
	appId: '1:831728696798:web:6624052698436cf7e7314f'
};

// Initialise Firebase and the services we use
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Use the local emulators while developing
if (import.meta.env.DEV) {
	connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
	connectFirestoreEmulator(db, '127.0.0.1', 8080);
}