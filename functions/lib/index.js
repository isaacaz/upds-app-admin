"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateNotificationFn = exports.createUserFn = exports.notificationEventsEveryDayFn = void 0;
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
const admin = require("firebase-admin");
const create_user_1 = require("./modules/create-user");
const new_notification_1 = require("./modules/new-notification");
const notification_events_1 = require("./modules/notification-events");
// export const helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });
admin.initializeApp();
exports.notificationEventsEveryDayFn = notification_events_1.notificateEvents;
exports.createUserFn = create_user_1.createUser;
exports.generateNotificationFn = new_notification_1.generateNotification;
//# sourceMappingURL=index.js.map