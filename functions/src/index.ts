import {setGlobalOptions} from "firebase-functions";
import {initializeApp} from "firebase-admin/app";

// Run every function in London, next to the Firestore database,
// and limit how many copies can run at once to control costs
setGlobalOptions({maxInstances: 10, region: "europe-west2"});

initializeApp();

export {joinWithInvite} from "./invites.js";
