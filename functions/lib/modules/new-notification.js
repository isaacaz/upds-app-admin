"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateNotification = void 0;
// new-notification.ts (Firebase Functions v2 syntax)
// import { onDocumentCreated } from 'firebase-functions/v2/firestore';
const firestore_1 = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");
// admin.initializeApp();
const NOTIFICATION_TOPIC = "upds-app"; // Topic identifier
exports.generateNotification = (0, firestore_1.onDocumentCreated)("NOTIFICATIONS/{id}", async (event) => {
    const snapshot = event.data;
    if (!snapshot) {
        console.log("No data associated with the event");
        return;
    }
    const notif = snapshot.data();
    const notifId = event.params.id;
    console.log("Notification data:", notif);
    try {
        // Format the message according to FCM v1 API requirements
        const message = {
            topic: NOTIFICATION_TOPIC,
            notification: {
                title: notif.title,
                body: notif.body,
            },
            data: Object.assign({ notifId: notifId }, Object.fromEntries(Object.entries(notif)
                .filter(([key]) => key !== "title" &&
                key !== "body" &&
                key !== "userId" &&
                key !== "date")
                .map(([key, value]) => [key, String(value)]))),
            // Add Android and iOS specific configurations
            android: {
                priority: "high",
            },
            apns: {
                payload: {
                    aps: {
                        contentAvailable: true,
                    },
                },
            },
        };
        console.log("Sending message:", JSON.stringify(message, null, 2));
        // Use the v1 API through the messaging() service
        const response = await admin.messaging().send(message);
        console.log("Successfully sent notification to topic:", response);
        return { success: true, messageId: response };
    }
    catch (error) {
        console.error("Error sending notification to topic:", error);
        return { success: false, error: JSON.stringify(error) };
    }
});
// export const generateNotificationFn = generateNotification;
//# sourceMappingURL=new-notification.js.map