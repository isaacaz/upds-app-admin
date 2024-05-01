/* eslint-disable linebreak-style */
/*
import { onRequest } from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger"; */
/* import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { generatePassword } from "./lib/generatePassword";
import { User } from "./types/user"; */
// Start writing functions
// https://firebase.google.com/docs/functions/typescript
import * as admin from "firebase-admin";
import { createUser } from "./modules/create-user";
import { notificateEventsEverySecond } from "./modules/notification-events";

// export const helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });
admin.initializeApp();

export const notificationEventsFn = notificateEventsEverySecond;

export const createUserFn = createUser;
