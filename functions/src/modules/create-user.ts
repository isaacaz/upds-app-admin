// Import v2 functions instead of v1
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import * as admin from "firebase-admin";
import { User } from "../types/user";
import { generatePassword } from "../utils/generatePassword";
import { sendMail } from "../utils/send-email";
import { TemplateEmail, generateNewUserEmail } from "../templates/email";

// Use onDocumentCreated from v2
export const createUser = onDocumentCreated("USERS/{id}", async (event) => {
  // Get the snapshot from event.data instead of directly from the function parameter
  const snapshot = event.data;
  if (!snapshot) {
    console.log("No data associated with the event");
    return;
  }

  // Get the user data and ID from the event
  const user = snapshot.data() as User;
  const uid = event.params.id;

  try {
    const password = generatePassword();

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
    await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(generateNewUserEmail(user.name, link)).toString(),
    });

    console.log(`User ${uid} created successfully and email sent to ${email}`);
    return { success: true };
  } catch (error) {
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
