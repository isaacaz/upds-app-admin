import { data } from "autoprefixer";
import { toast } from "react-hot-toast";

export const enviarNotificacion = async ({ title, body, to = "" }) => {
    const firebaseKey = import.meta.env.VITE_FIREBASE_KEY
    const fcmEndpoint = 'https://fcm.googleapis.com/fcm/send';

    const notification = {
        title,
        body,
        //image: "https://tarija.upds.edu.bo/Proyecciones/Content/upds-app/img/logo%203d.png"
    };

    const response = await fetch(fcmEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `key=${firebaseKey}`,
        },
        body: JSON.stringify({
            notification: notification,
            //to: "eCnsr6QjToe-5E1qPvg068:APA91bEvIwWIEg-G-zAPXyw7h6_TdIKj1ZQnZdtevBNVyxjDfJjjldvI6uMlu3FnDhQ3wadHP4rV2BU1u30wFkvdMKUCyg-7zwc34xClh4XDzXpbi1fjTVnCjMrdDP_V4pXhMOfWH7FW",
            condition: "'upds' in topics",
            data: {
                to
            }
        }),
    });

    if (response.ok) {
        toast.success("Notificación enviada exitosamente")
    } else {
        toast.error('Error al enviar la notificación:' + response.statusText)
    }
};

export const enviarNotificacionDevice = async ({ title, body, device, to }) => {
    const firebaseKey = import.meta.env.VITE_FIREBASE_KEY
    const fcmEndpoint = 'https://fcm.googleapis.com/fcm/send';

    const notification = {
        title,
        body,
        //image: "https://tarija.upds.edu.bo/Proyecciones/Content/upds-app/img/logo%203d.png"
    };

    const response = await fetch(fcmEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `key=${firebaseKey}`,
        },
        body: JSON.stringify({
            notification: notification,
            to: device,
            data: {
                to
            }
            //condition: "'upds' in topics"
        }),
    });

    if (response.ok) {
        toast.success("Notificación enviada exitosamente")
    } else {
        toast.error('Error al enviar la notificación: ' + response.statusText)
    }
};