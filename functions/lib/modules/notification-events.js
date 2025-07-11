"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificateEvents = void 0;
// Import v2 specific modules
// import { onSchedule } from "firebase-functions/v2/scheduler";
const scheduler_1 = require("firebase-functions/v2/scheduler");
const admin = require("firebase-admin");
const tempo_1 = require("@formkit/tempo");
// Notification constants
const EVENTS_FIREBASE_PATH = "ACADEMIC_CALENDAR";
// const NOTIFICATION_TOKEN = "upds-app";
// Use onSchedule instead of functions.pubsub.schedule
exports.notificateEvents = (0, scheduler_1.onSchedule)({
    schedule: "every day 08:00",
    timeZone: "America/La_Paz",
    region: "us-central1", // Change this to your preferred region
}, async () => {
    try {
        const db = admin.firestore();
        const nowDay = new Date();
        nowDay.setHours(nowDay.getHours() - 4); // -4 hours to avoid timezone problems
        const day = (0, tempo_1.dayStart)(nowDay);
        console.log("🚀 ~ onSchedule ~ nowDay:", nowDay, "DAY", day);
        const eventsRef = db
            .collection(EVENTS_FIREBASE_PATH)
            .where("state", "==", true)
            .where("start", ">=", day)
            // start of week
            .where("start", "<=", (0, tempo_1.dayEnd)((0, tempo_1.addDay)(day, 2)));
        const snapshot = await eventsRef.get();
        let events = snapshot.docs.map((doc) => {
            const data = doc.data();
            return Object.assign(Object.assign({}, data), { id: doc.id, start: (0, tempo_1.dayStart)(data.start.toDate()), end: data.end.toDate() });
        });
        console.log(JSON.stringify(events));
        // Check for payment limit date events
        const paymentLimitDateEvent = events.find((e) => e.title === "Fecha Límite de Pago");
        if (paymentLimitDateEvent) {
            const daysDifference = (0, tempo_1.diffDays)(paymentLimitDateEvent.start, day);
            console.log("🚀 ~ onSchedule ~ DIAS FALTANTES PARA FECHA LIMITE DE PAGO:", daysDifference);
            let title = "";
            let body = "";
            if (daysDifference === 1) {
                title = "¡Mañana es la Fecha Límite!";
                body =
                    "Recuerda realizar el pago antes de la fecha límite. Evita largas filas, multas o recargos. 😎";
            }
            else if (daysDifference <= 0) {
                title = "¡Hoy es la Fecha Límite de Pago!";
                body =
                    "No olvides realizar el pago hoy mismo. Paga con cualquier método de pago disponible ya mismo 😱.";
            }
            // Only proceed if we have a title and body (i.e., if daysDifference is 1 or 0)
            if (title && body) {
                // const payload = {
                //   topic: NOTIFICATION_TOKEN,
                //   notification: {
                //     title,
                //     body,
                //   },
                //   data: {
                //     to: "/services",
                //     //! REMOVER
                //     //      externalLink: "https://www.upds.edu.bo/",
                //   },
                //   // Add Android and iOS specific configurations for FCM V1 API
                //   android: {
                //     priority: "high" as const,
                //   },
                //   apns: {
                //     payload: {
                //       aps: {
                //         contentAvailable: true,
                //       },
                //     },
                //   },
                // };
                events = events.filter((e) => e.id !== paymentLimitDateEvent.id);
                await db.collection("NOTIFICATIONS").add({
                    title,
                    body,
                    date: new Date(),
                    to: "/services",
                });
                // await admin.messaging().send(payload);
                console.log("Payment limit notification created successfully");
            }
        }
        // Check for module start events
        const moduleStart = events.find((e) => e.title === "Inicio de Módulo");
        if (moduleStart) {
            const daysDifference = (0, tempo_1.diffDays)(moduleStart.start, day);
            let sendNotification = false;
            console.log("🚀 ~ onSchedule ~ DIAS FALTANTES PARA INICIO DE MODULO", daysDifference);
            let title = "";
            let body = "";
            if (daysDifference === 1) {
                title = "¡Mañana inicia el Módulo!";
                body =
                    "Si aún no programaste todas tu materia, ¡hazlo ahora mismo y no dejes lo mas importante para el último momento! 📚";
                sendNotification = true;
            }
            else if (daysDifference <= 0) {
                title = "¡Hoy inicia el Módulo!";
                body =
                    "¿Aún no has programado todas tus materias? No pierdas tiempo y hazlo ahora mismo para empezar con un inicio exitoso. 📝";
                sendNotification = true;
            }
            events = events.filter((e) => e.id !== moduleStart.id);
            if (sendNotification) {
                // const payload = {
                //   topic: NOTIFICATION_TOKEN,
                //   notification: {
                //     title,
                //     body,
                //   },
                //   // Add platform-specific configurations
                //   android: {
                //     priority: "high" as const,
                //   },
                //   apns: {
                //     payload: {
                //       aps: {
                //         contentAvailable: true,
                //       },
                //     },
                //   },
                // };
                await db.collection("NOTIFICATIONS").add({
                    title,
                    body,
                    date: new Date(),
                });
                // await admin.messaging().send(payload);
                console.log("Module start notification created successfully");
            }
        }
        // Check for module end events
        const moduleEnd = events.find((e) => e.title === "Conclusión del Módulo");
        if (moduleEnd) {
            const daysDifference = (0, tempo_1.diffDays)(moduleEnd.start, day);
            let sendNotification = false;
            console.log("🚀 ~ onSchedule ~ DIAS FALTANTES PARA FIN DE MODULO", daysDifference);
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
                // const payload = {
                //   topic: NOTIFICATION_TOKEN,
                //   notification: {
                //     title,
                //     body,
                //   },
                //   // Add platform-specific configurations
                //   android: {
                //     priority: "high" as const,
                //   },
                //   apns: {
                //     payload: {
                //       aps: {
                //         contentAvailable: true,
                //       },
                //     },
                //   },
                // };
                await db.collection("NOTIFICATIONS").add({
                    title,
                    body,
                    date: new Date(),
                });
                // await admin.messaging().send(payload);
                console.log("Module end notification created successfully");
            }
        }
        // Check for events happening today
        events = events.filter((e) => (0, tempo_1.sameDay)(e.start, day));
        if (events.length > 0) {
            const title = "¡Recordatorio de nuestro Calendario!";
            let body = "Tienes los siguientes eventos/actividades planificados para el dia de hoy:\n";
            // Construir la lista de eventos pendientes
            events.forEach((event) => {
                body += `📅 ${event.title}\n`;
            });
            const to = "/academic-calendar";
            // const payload = {
            //   topic: NOTIFICATION_TOKEN,
            //   notification: {
            //     title,
            //     body,
            //   },
            //   data: {
            //     to,
            //   },
            //   // Add platform-specific configurations
            //   android: {
            //     priority: "high" as const,
            //   },
            //   apns: {
            //     payload: {
            //       aps: {
            //         contentAvailable: true,
            //       },
            //     },
            //   },
            // };
            await db.collection("NOTIFICATIONS").add({
                title,
                body,
                date: new Date(),
                to,
            });
            // await admin.messaging().send(payload);
            console.log("Today's events notification created successfully");
        }
        // return { success: true };
    }
    catch (error) {
        console.error("Error in notificateEvents function:", error);
        // return { success: false, error: JSON.stringify(error) };
    }
});
//# sourceMappingURL=notification-events.js.map