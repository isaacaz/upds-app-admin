"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
// Import v2 functions instead of v1
const firestore_1 = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");
const generatePassword_1 = require("../utils/generatePassword");
const send_email_1 = require("../utils/send-email");
const email_1 = require("../templates/email");
// Use onDocumentCreated from v2
exports.createUser = (0, firestore_1.onDocumentCreated)("USERS/{id}", async (event) => {
    // Get the snapshot from event.data instead of directly from the function parameter
    const snapshot = event.data;
    if (!snapshot) {
        console.log("No data associated with the event");
        return;
    }
    // Get the user data and ID from the event
    const user = snapshot.data();
    const uid = event.params.id;
    try {
        const password = (0, generatePassword_1.generatePassword)();
        // Create the Firebase Auth user
        await admin.auth().createUser({
            uid,
            email: user.email,
            emailVerified: true,
            password,
        });
        // Generate password reset link
        const email = user.email;
        const link = await admin.auth().generatePasswordResetLink(email, {
            url: "https://tarija.upds.edu.bo/PRERELEASE/upds-app/restablecer-contrasena",
        });
        console.log("Password reset link generated:", link);
        // Send email with reset link
        await (0, send_email_1.sendMail)({
            from: "Dante",
            to: email,
            html: new email_1.TemplateEmail((0, email_1.generateNewUserEmail)(user.name, link)).toString(),
        });
        console.log(`User ${uid} created successfully and email sent to ${email}`);
        return { success: true };
    }
    catch (error) {
        console.error("Error creating user:", error);
        return { success: false, error: JSON.stringify(error) };
    }
    /*  Alternative email with credentials could be sent instead
    await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(
        generateNewUserEmailCredentials(user.name, email, password)
      ).toString(),
    }); */
});
//# sourceMappingURL=create-user.js.map