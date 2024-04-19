import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { User } from "../types/user";
import { generatePassword } from "../lib/generatePassword";

export const createUser = functions.firestore
  .document("Users/{id}")
  .onCreate(async (change, context) => {
    const user = change.data() as User;
    const uid = context.params.id;

    const password = generatePassword();
    console.log("🚀 ~ .onCreate ~ password:", password);
    const userAuthRecord = await admin.auth().createUser({
      uid,
      email: user.email,
      emailVerified: true,
      password,
    });

    await admin
      .auth()
      .setCustomUserClaims(userAuthRecord.uid, { superadmin: true });

    const email = user.email;
    const link = await admin.auth().generatePasswordResetLink(email, {
      url: "http://localhost:5173",
    });
    console.log(link);
  });
