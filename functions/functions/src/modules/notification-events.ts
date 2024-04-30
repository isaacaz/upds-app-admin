import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { EventCalendar } from "../types/event-calendar";

// Notificate events with cloud messageing
const EVENTS_FIREBASE_PATH = "ACADEMIC_CALENDAR";

export const notificateEventsEverySecond = functions.firestore //.onRun(async () => { // .timeZone("America/La_Paz") // .schedule("every 1 seconds") //.pubsub
  .document("XDDDD/{id}")
  .onCreate(async () => {
    const db = admin.firestore();

    console.log("XDDDDDDDDDDDDDDDDDD");

    const eventsRef = db
      .collection(EVENTS_FIREBASE_PATH)
      .where("state", "==", true);

    console.log("eventsRef", eventsRef);

    const snapshot = await eventsRef.get();
    console.log("snapshot", snapshot);
    const events = snapshot.forEach((doc) => {
      const data = doc.data();
      console.log(data);
      return {
        ...data,
        id: doc.id,
        start: data.start.toDate(),
        end: data.end.toDate(),
      } as EventCalendar;
    });

    console.log("EVENTS", events);

    /*   const now = new Date(); */
    /* const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1
    ); */
    /* 
    const todayEvents = events.filter((event) => {
      return event.start >= today && event.start < tomorrow;
    }); */

    /*     const tokens: string[] = [];
    const usersRef = collection("users");
    const usersSnapshot = await usersRef.get();
    usersSnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.token) {
        tokens.push(data.token);
      }
    }); */

    /*  const payload: admin.messaging.MessagingPayload = {
      notification: {
        title: "Eventos de hoje",
        body: Você tem ${todayEvents.length} eventos hoje!,
      },
    }; */

    /*     const options: admin.messaging.MessagingOptions = {
      priority: "high",
      timeToLive: 60 * 60 * 24,
    }; */

    /*     await admin.messaging().sendToTopic("upds-app", payload); */
  });
