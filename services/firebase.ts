import { initializeApp, FirebaseApp } from "firebase/app";
import { getDatabase, ref, onChildAdded, Database } from "firebase/database";
import type { Reading } from '../types';

// =================================================================================
// TODO: PASTE YOUR FIREBASE CONFIGURATION HERE
// =================================================================================
// This object should be filled with your Firebase project's credentials.
// You can find this in your Firebase project settings.
// For Firebase JS SDK v7.20.0 and later, measurementId is optional.
const firebaseConfig = {
  apiKey: "AIzaSyAtXb4-Il8VhP61AmJxDdwcO6ffdMHcsqY",
  authDomain: "mosquitoiot.firebaseapp.com",
  databaseURL: "https://mosquitoiot-default-rtdb.firebaseio.com",
  projectId: "mosquitoiot",
  storageBucket: "mosquitoiot.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
// =================================================================================

let app: FirebaseApp | null = null;
let database: Database | null = null;

/**
 * Initializes the Firebase app and database connection.
 * Throws an error if the configuration is incomplete.
 */
const initializeFirebase = () => {
  // Memoization: only initialize once
  if (app) return;

  // Proactive check for placeholder configuration
  if (
    !firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith("YOUR_") ||
    !firebaseConfig.databaseURL || firebaseConfig.databaseURL.startsWith("YOUR_") ||
    !firebaseConfig.projectId || firebaseConfig.projectId.startsWith("YOUR_")
  ) {
    throw new Error(
      "Firebase configuration is incomplete. Please update the placeholder values in `src/services/firebase.ts`."
    );
  }
  
  app = initializeApp(firebaseConfig);
  database = getDatabase(app);
};

/**
 * Initializes Firebase if not already done, and then listens for new children 
 * added to the 'lecturas_combinadas' path in the Firebase Realtime Database.
 * @param callback A function to be called with the new reading data whenever a new entry is added.
 */
export const listenToReadings = (callback: (reading: Reading) => void) => {
  // This will throw an error if config is incomplete, which will be caught in App.tsx
  initializeFirebase();

  if (!database) {
    // This should not happen if initializeFirebase succeeded, but it's a good safeguard.
    throw new Error("Firebase Database is not initialized.");
  }

  const readingsRef = ref(database, 'lecturas_combinadas');
  
  onChildAdded(readingsRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      
      // Construct the new reading object with type safety.
      const newReading: Reading = {
        id: snapshot.key as string,
        temperatura_c: data.temperatura_c,
        humedad: data.humedad,
        detecciones: data.detecciones,
        timestamp: data.timestamp
      };

      callback(newReading);
    }
  });
};