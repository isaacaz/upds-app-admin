type SendNotificationProps = {
  title: string;
  body: string;
  to?: string;
};

//! ERROR: CAMBIAR upds-test por upds
const DEFAULT_TOPIC_NOTIFICATIONS = "upds-test";

const sendNotification = async ({
  title,
  body,
  to = "",
}: SendNotificationProps) => {
  const firebaseKey = import.meta.env.VITE_FIREBASE_KEY;
  const fcmEndpoint = "https://fcm.googleapis.com/fcm/send";

  const notification = {
    title,
    body,
    //image: "https://tarija.upds.edu.bo/Proyecciones/Content/AppUpds/img/logo%203d.png"
  };

  await fetch(fcmEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `key=${firebaseKey}`,
    },
    body: JSON.stringify({
      notification: notification,
      //to: "eCnsr6QjToe-5E1qPvg068:APA91bEvIwWIEg-G-zAPXyw7h6_TdIKj1ZQnZdtevBNVyxjDfJjjldvI6uMlu3FnDhQ3wadHP4rV2BU1u30wFkvdMKUCyg-7zwc34xClh4XDzXpbi1fjTVnCjMrdDP_V4pXhMOfWH7FW",
      condition: `'${DEFAULT_TOPIC_NOTIFICATIONS}' in topics`,
      data: {
        to,
      },
    }),
  });
};

type SendNotificationDeviceProps = {
  title: string;
  body: string;
  to?: string;
  device: string;
};

const sendNotificationDevice = async ({
  title,
  body,
  to = "",
  device,
}: SendNotificationDeviceProps) => {
  const firebaseKey = import.meta.env.VITE_FIREBASE_KEY;
  const fcmEndpoint = "https://fcm.googleapis.com/fcm/send";

  const notification = {
    title,
    body,
    //image: "https://tarija.upds.edu.bo/Proyecciones/Content/AppUpds/img/logo%203d.png"
  };

  await fetch(fcmEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `key=${firebaseKey}`,
    },
    body: JSON.stringify({
      notification: notification,
      to: device,
      data: {
        to,
      },
      //condition: "'upds' in topics"
    }),
  });
};

export default {
  sendNotification,
  sendNotificationDevice,
};
