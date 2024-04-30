import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { User } from "../types/user";
import { generatePassword } from "../lib/generatePassword";
import { sendMail } from "../lib/send-email";
import { TemplateEmail, generateNewUserEmail } from "../templates/email";

export const createUser = functions.firestore
  .document("USERS/{id}")
  .onCreate(async (change, context) => {
    const user = change.data() as User;
    const uid = context.params.id;

    const password = generatePassword();

    await admin.auth().createUser({
      uid,
      email: user.email,
      emailVerified: true,
      password,
    });

    const email = user.email;
    const link = await admin.auth().generatePasswordResetLink(email, {
      url: "https://tarija.upds.edu.bo/PRERELEASE/upds-app/restablecer-contrasena",
    });
    console.log(link);

    await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(generateNewUserEmail(user.name, link)).toString(),
    });

    /*     await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(
        generateNewUserEmailCredentials(user.name, email, password)
      ).toString(),
    }); */
  });
