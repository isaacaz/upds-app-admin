import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { EventCalendar } from "../types/event-calendar";
import { addDay, diffDays, dayStart } from "@formkit/tempo";
import { MessagingPayload } from "../types/firebase";
// Notificate events with cloud messageing
const EVENTS_FIREBASE_PATH = "ACADEMIC_CALENDAR";

export const notificateEventsEverySecond = functions.firestore //.onRun(async () => { // .timeZone("America/La_Paz") // .schedule("every 1 seconds") //.pubsub
  .document("TEST/{id}")
  .onCreate(async () => {
    const db = admin.firestore();

    const nowDay = new Date();
    nowDay.setHours(nowDay.getHours() - 4); // -4 hours to avoid timezone problems
    console.log("🚀 ~ .onCreate ~ noewDay:", nowDay);

    const eventsRef = db
      .collection(EVENTS_FIREBASE_PATH)
      .where("state", "==", true)
      .where("start", ">", nowDay)
      // start  of week
      .where("start", "<=", addDay(nowDay, 4));

    const snapshot = await eventsRef.get();

    let events: EventCalendar[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        start: dayStart(data.start.toDate()),
        end: data.end.toDate(),
      } as EventCalendar;
    });

    console.log(JSON.stringify(events));

    const paymentLimitDateEvent = events.find(
      (e) => e.title === "Fecha Límite de Pago"
    );

    if (paymentLimitDateEvent) {
      const daysDifference = diffDays(paymentLimitDateEvent.start, nowDay);
      console.log(
        "🚀 ~ .onCreate ~ DIAS FALTANTES PARA FECHA LIMITE DE PAGO:",
        daysDifference
      );

      let title = "";
      let body = "";

      if (daysDifference >= 3) {
        title = "Recordatorio de Pago";
        body =
          "Recuerda realizar el pago antes de la fecha límite. Evita filas y paga con anticipación. 😎";
      } else if (daysDifference === 2) {
        title = "¡Últimos 2 días para Pagar!";
        body =
          "No te olvides de realizar el pago pronto. Evita multas o recargos. 🤠";
      } else if (daysDifference === 1) {
        title = "¡Mañana es la Fecha Límite!";
        body =
          "Asegúrate de realizar el pago antes de que termine el día. Evita largas filas, multas o recargos. 🤓";
      } else if (daysDifference <= 0) {
        title = "¡Hoy es la Fecha Límite!";
        body =
          "No olvides realizar el pago hoy mismo. Paga con cualquier método de pago disponible ya mismo 😱.";
      }

      const payload: MessagingPayload = {
        notification: {
          title,
          body,
        },
      };

      events = events.filter((e) => e.id !== paymentLimitDateEvent.id);

      admin.messaging().sendToTopic("upds-app", payload);
    }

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
