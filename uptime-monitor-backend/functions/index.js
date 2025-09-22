// functions/index.js
// No changes needed here.

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const logger = require("firebase-functions/logger");

// Initialize the Firebase Admin SDK. This gives our backend code
// full access to our Firebase project.
admin.initializeApp();

/**
 * Creates a new monitor document in Firestore for an authenticated user.
 * This is a "Callable Function", a secure way for your front-end app
 * to run backend code.
 */
exports.createMonitor = onCall((request) => {
  // 1. Check if the user making the request is actually logged in.
  //    The 'request.auth' object is automatically populated by Firebase.
  if (!request.auth) {
    logger.error("User is not authenticated.");
    throw new HttpsError("unauthenticated", "You must be logged in to create a monitor.");
  }

  // 2. Get the data sent from the front-end (e.g., from a form).
  const url = request.data.url;
  const name = request.data.name;
  
  // 3. Get the user's unique ID from the auth object.
  const userId = request.auth.uid;

  // Basic validation.
  if (!url || !name) {
    throw new HttpsError("invalid-argument", "The function must be called with 'url' and 'name' arguments.");
  }

  logger.info(`Creating monitor for user: ${userId}`, {url: url, name: name});

  // 4. Add the new monitor document to the "monitors" collection in Firestore.
  //    This returns a "Promise".
  return admin.firestore().collection("monitors").add({
    name: name,
    url: url,
    status: "pending", // Always start with a pending status.
    lastChecked: null,
    // CRITICAL: We tag the document with the owner's user ID.
    // This is what our security rule from Step 2 will check against.
    userId: userId, 
  }).then((writeResult) => {
    // 5. If the database write is successful, send the ID of the new
    //    document back to the front-end.
    logger.info(`Successfully created monitor with ID: ${writeResult.id}`);
    return { monitorId: writeResult.id };
  }).catch((error) => {
    logger.error("Failed to create monitor in Firestore", error);
    throw new HttpsError("internal", "Failed to create monitor.");
  });
});