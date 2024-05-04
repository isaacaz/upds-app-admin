import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { EventCalendar } from "../types/event-calendar";
import { addDay, diffDays, dayStart, dayEnd, sameDay } from "@formkit/tempo";
import { MessagingPayload } from "../types/firebase";
// Notificate events with cloud messageing
const EVENTS_FIREBASE_PATH = "ACADEMIC_CALENDAR";

const NOTIFICATION_TOKEN = "upds-app";

export const notificateEvents = functions.pubsub
  .schedule("every day 08:00")
  .timeZone("America/La_Paz")
  .onRun(async () => {
    //  .document("TEST/{id}")
    //.onCreate(async () => {
    const db = admin.firestore();

    const nowDay = new Date();
    nowDay.setHours(nowDay.getHours() - 4); // -4 hours to avoid timezone problems

    const day = dayStart(nowDay);
    console.log("🚀 ~ .onCreate ~ noewDay:", nowDay, "DAY", day);

    const eventsRef = db
      .collection(EVENTS_FIREBASE_PATH)
      .where("state", "==", true)
      .where("start", ">=", day)
      // start  of week
      .where("start", "<=", dayEnd(addDay(day, 2)));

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
      const daysDifference = diffDays(paymentLimitDateEvent.start, day);
      console.log(
        "🚀 ~ .onCreate ~ DIAS FALTANTES PARA FECHA LIMITE DE PAGO:",
        daysDifference
      );

      let title = "";
      let body = "";

      if (daysDifference === 1) {
        title = "¡Mañana es la Fecha Límite!";
        body =
          "Recuerda realizar el pago antes de la fecha límite. Evita largas filas, multas o recargos. 😎";
      } else if (daysDifference <= 0) {
        title = "¡Hoy es la Fecha Límite de Pago!";
        body =
          "No olvides realizar el pago hoy mismo. Paga con cualquier método de pago disponible ya mismo 😱.";
      }

      const payload: MessagingPayload = {
        notification: {
          title,
          body,
        },
        data: {
          to: "/services",
          //! REMOVER
          //      externalLink: "https://www.upds.edu.bo/",
        },
      };

      events = events.filter((e) => e.id !== paymentLimitDateEvent.id);

      db.collection("NOTIFICATIONS").add({
        title,
        body,
        date: new Date(),
        to: "/services",
      });

      admin.messaging().sendToTopic(NOTIFICATION_TOKEN, payload);
    }

    const moduleStart = events.find((e) => e.title === "Inicio de Módulo");

    if (moduleStart) {
      const daysDifference = diffDays(moduleStart.start, day);
      let sendNotification = false;
      console.log(
        "🚀 ~ .onCreate ~ DIAS FALTANTES PARA INICIO DE MODULO",
        daysDifference
      );

      let title = "";
      let body = "";

      if (daysDifference === 1) {
        title = "¡Mañana inicia el Módulo!";
        body =
          "Si aún no programaste todas tu materia, ¡hazlo ahora mismo y no dejes lo mas importante para el último momento! 📚";
        sendNotification = true;
      } else if (daysDifference <= 0) {
        title = "¡Hoy inicia el Módulo!";
        body =
          "¿Aún no has programado todas tus materias? No pierdas tiempo y hazlo ahora mismo para empezar con un inicio exitoso. 📝";
        sendNotification = true;
      }

      events = events.filter((e) => e.id !== moduleStart.id);

      if (sendNotification) {
        const payload: MessagingPayload = {
          notification: {
            title,
            body,
          },
        };

        db.collection("NOTIFICATIONS").add({
          title,
          body,
          date: new Date(),
        });

        admin.messaging().sendToTopic(NOTIFICATION_TOKEN, payload);
      }
    }

    const moduleEnd = events.find((e) => e.title === "Conclusión del Módulo");

    if (moduleEnd) {
      const daysDifference = diffDays(moduleEnd.start, day);
      let sendNotification = false;
      console.log(
        "🚀 ~ .onCreate ~ DIAS FALTANTES PARA FIN DE MODULO",
        daysDifference
      );

      let title = "";
      let body = "";

      if (daysDifference <= 0) {
        title = "¡Feliz fin de Módulo!";
        body =
          "Felicidades por completar este importante paso en tu camino educativo. Sigue adelante con valentía y confianza en ti mismo. 💙🤍";

        sendNotification = true;
      }

      events = events.filter((e) => e.id !== moduleEnd.id);

      if (sendNotification) {
        const payload: MessagingPayload = {
          notification: {
            title,
            body,
          },
        };

        db.collection("NOTIFICATIONS").add({
          title,
          body,
          date: new Date(),
        });

        admin.messaging().sendToTopic(NOTIFICATION_TOKEN, payload);
      }
    }

    events = events.filter((e) => sameDay(e.start, day));

    if (events.length > 0) {
      const title = "¡Recordatorio de nuestro Calendario!";
      let body =
        "Tienes los siguientes eventos/actividades planificados para el dia de hoy:\n";

      // Construir la lista de eventos pendientes
      events.forEach((event) => {
        body += `📅 ${event.title}\n`;
      });

      const to = "/academic-calendar";

      const payload: MessagingPayload = {
        notification: {
          title,
          body,
        },
        data: {
          to,
        },
      };

      db.collection("NOTIFICATIONS").add({
        title,
        body,
        date: new Date(),
        to,
      });

      admin.messaging().sendToTopic(NOTIFICATION_TOKEN, payload);
    }
  });
