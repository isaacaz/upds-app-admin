import {
  collection,
  orderBy,
  limit,
  query,
  onSnapshot,
  doc,
  addDoc,
  updateDoc,
  getCountFromServer,
  where,
  getDocs,
  startAfter,
} from "firebase/firestore";
import { FirebaseDB } from "../firebase/config";
import { IMessage } from "../types/chat/message";
import { IUserChat } from "../types/chat/user-chat";
import { MessageType } from "../modules/chat/data/schema";
import { months } from "@/data/months";
import { addDays, addSeconds } from "date-fns";

const FIREBASE_KEY = "CHATS";

export const getChatsRealtime = (setData: any, limitDocs = 10) => {
  const chatRef = collection(FirebaseDB, FIREBASE_KEY);

  const q = query(chatRef, orderBy("latestMessage", "desc"), limit(limitDocs));

  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const chats: IUserChat[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data() as IUserChat;
      chats.push({
        ...data,
        //@ts-ignore
        latestMessage: new Date(data.latestMessage.toDate()),
        id: doc.id,
      });
    });

    setData(chats);
  });

  return unsubscribe;
};

export const getMessagesChat = (setData: any, chatId: string) => {
  try {
    const chatRef = doc(FirebaseDB, FIREBASE_KEY, chatId);

    const q = query(collection(chatRef, "messages"), orderBy("date", "desc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const messages: IMessage[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data() as IMessage;
        messages.push({
          ...data,
          //@ts-ignore
          date: new Date(data.date.toDate()),
          id: doc.id,
        });
      });
      messages.sort((a, b) => a.date.getTime() - b.date.getTime());
      setData(messages);
    });

    return unsubscribe;
  } catch (e) {
    console.log(e);
  }
};

export const insertMessage = async (chatId: string, message: MessageType) => {
  /*  const newMensaje = {
    message: message.trim(),
    isSent: false,
    date: new Date(),
    device: "null",
    uname: "UPDS",
  }; */

  await addDoc(collection(FirebaseDB, `CHATS/${chatId}/messages`), message);
};

export const updateStatus = async (chatId: string) => {
  const noticia = doc(FirebaseDB, FIREBASE_KEY, chatId);
  await updateDoc(noticia, {
    isRead: 1,
  });
};

const getTotalChats = async () => {
  try {
    const chatRef = collection(FirebaseDB, FIREBASE_KEY);
    const q = query(chatRef, where("latestMessage", "!=", null));

    const snapshot = await getCountFromServer(q);

    return snapshot.data().count;
  } catch (error: any) {
    console.log("🚀 ~ getTotalChats ~ error:", error);
    throw new Error(error);
  }
};

const getPendingChats = async () => {
  try {
    const chatRef = collection(FirebaseDB, FIREBASE_KEY);
    const q = query(
      chatRef,
      where("latestMessage", "!=", null),
      where("isRead", "==", 0)
    );

    const snapshot = await getCountFromServer(q);

    return snapshot.data().count;
  } catch (error: any) {
    console.log("🚀 ~ getPendingChats ~ error:", error);
    throw new Error(error);
  }
};

const calcAvgTimeResponse = async () => {
  const chatsQuery = query(collection(FirebaseDB, FIREBASE_KEY));
  const chatSnapshots = await getDocs(chatsQuery);

  let totalTiempoRespuesta = 0;
  let totalRespuestas = 0;

  await Promise.all(
    chatSnapshots.docs.map(async (chatDoc) => {
      const chatId = chatDoc.id;
      console.log("🚀 ~ chatSnapshots.forEach ~ chatDoc:", chatDoc.data());

      const messagesQuery = query(
        collection(doc(FirebaseDB, "CHATS", chatId), "messages"),
        where("isSent", "==", true),
        orderBy("date")
      );

      const messageSnapshots = await getDocs(messagesQuery);

      const pastAdminReponses: any[] = [];

      await Promise.all(
        messageSnapshots.docs.map(async (messageDoc) => {
          const messageData = messageDoc.data();

          if (messageData.isSent) {
            const dateUsuario = messageData.date.toDate();

            const respuestasQuery = query(
              collection(doc(FirebaseDB, "CHATS", chatId), "messages"),
              where("isSent", "==", false),
              orderBy("date"),
              startAfter(messageDoc)
            );
            const respuestasSnapshots = await getDocs(respuestasQuery);

            if (!respuestasSnapshots.empty) {
              if (pastAdminReponses.includes(respuestasSnapshots.docs[0].id))
                return;

              const primerRespuesta = respuestasSnapshots.docs[0].data();
              pastAdminReponses.push(respuestasSnapshots.docs[0].id);

              const dateAdmin = primerRespuesta.date.toDate();
              //--
              // primerRespuesta.date = primerRespuesta.date.toDate();
              // messageData.date = messageData.date.toDate();
              //--
              const tiempoRespuesta = dateAdmin - dateUsuario;
              totalTiempoRespuesta += tiempoRespuesta;
              totalRespuestas++;

              /*        console.log("🚀 ~ messageSnapshots.forEach ~ data:", {
                mensaje: messageData,
                primerRespuesta,
                dateAdmin,
                tiempoRespuesta,
                totalTiempoRespuesta,
                totalRespuestas,
              }); */
            }
          }
        })
      );
    })
  );

  const tiempoPromedio = totalTiempoRespuesta / totalRespuestas;

  return {
    totalTiempoRespuesta,
    totalRespuestas,
    tiempoPromedio,
  };
};

const CACHE_KEY = "CACHE-ACTIVITYBYYEAR-";
const CACHE_TIME = addSeconds(new Date(), 30);

interface CacheData<T> {
  cacheTime: string;
  data: T;
}

type ActivityChat = {
  month: string;
  chatCount: number;
};

const getActivityByYearFromCache = async (year: number) => {
  const CACHE_STORAGE = CACHE_KEY + year;
  const obj = JSON.parse(
    localStorage.getItem(CACHE_STORAGE) ?? "{}"
  ) as CacheData<ActivityChat[]>;

  if (new Date(obj.cacheTime) > new Date()) {
    return obj.data;
  } else {
    localStorage.removeItem(CACHE_STORAGE);
    return await getActivityByYear(new Date(year, 0, 1));
  }
};

const getActivityByYear = async (date: Date): Promise<ActivityChat[]> => {
  try {
    const yearParam = date.getFullYear();

    const CACHE_STORAGE = CACHE_KEY + yearParam;
    if (localStorage.getItem(CACHE_STORAGE))
      return getActivityByYearFromCache(yearParam);

    const chatsRef = collection(FirebaseDB, FIREBASE_KEY);
    const chatsSnapshots = await getDocs(chatsRef);

    const pastMessages: any[] = [];
    const activityByMonth: any = {};

    const chatActivityMonth = months.map((month) => ({
      month,
      chatCount: 0,
    }));

    await Promise.all(
      chatsSnapshots.docs.map(async (chatDoc) => {
        const chatId = chatDoc.id;

        const messagesQuery = query(
          collection(doc(FirebaseDB, "CHATS", chatId), "messages"),
          where("isSent", "==", true),
          orderBy("date")
        );
        const messageSnapshots = await getDocs(messagesQuery);

        messageSnapshots.forEach((messageDoc) => {
          const messageData = messageDoc.data();
          const date = messageData.date.toDate();
          const month = date.toLocaleString("es-ES", { month: "long" });
          const year = date.getFullYear();
          const monthIndex = date.getMonth();

          if (year !== yearParam) return;

          const pastMessage = `${chatId}-${month}`;

          if (pastMessages.includes(pastMessage)) return;
          pastMessages.push(pastMessage);

          chatActivityMonth[monthIndex].chatCount++;
          /*   const key = `${month}`;

          if (!activityByMonth[key]) {
            activityByMonth[key] = 1;
          } else {
            activityByMonth[key]++;
          } */
        });
      })
    );

    const data = Object.keys(activityByMonth).map((key) => {
      return {
        //month: key.split("-")[1],
        month: key,
        //year: yearParam,
        chatCount: activityByMonth[key],
      };
    });

    const sortedData = chatActivityMonth?.toSorted((a, b) => {
      return months.indexOf(a.month) - months.indexOf(b.month);
    });

    localStorage.setItem(
      CACHE_STORAGE,
      JSON.stringify({
        cacheTime: CACHE_TIME,
        data: sortedData,
      })
    );

    return sortedData;
  } catch (error: any) {
    console.log("🚀 ~ getActivityByYear ~ error:", error);
    throw new Error(error);
  }
};

/* const getActivityByYear = async () => {
  try {
    const chatsRef = collection(FirebaseDB, FIREBASE_KEY);
    const chatsSnapshots = await getDocs(chatsRef);

    const pastMessages = [];

    const activityByMonth = {};

    // Iterar sobre todos los chats
    await Promise.all(
      chatsSnapshots.docs.map(async (chatDoc) => {
        const chatId = chatDoc.id;

        const messagesQuery = query(
          collection(doc(FirebaseDB, "CHATS", chatId), "messages"),
          where("isSent", "==", true),
          orderBy("date")
        );
        const messageSnapshots = await getDocs(messagesQuery);

        messageSnapshots.forEach((messageDoc) => {
          const messageData = messageDoc.data();
          const date = messageData.date.toDate();
          const month = date.toLocaleString("es-ES", { month: "long" });
          const year = date.getFullYear();

          const pastMessage = `${chatId}-${year}-${month}`;

          if (pastMessages.includes(pastMessage)) return;
          pastMessages.push(pastMessage);

          const key = `${year}-${month}`;

          if (!activityByMonth[key]) {
            activityByMonth[key] = 1;
          } else {
            activityByMonth[key]++;
          }
        });
      })
    );

    // Formatear los resultados
    const data = Object.keys(activityByMonth).map((key) => {
      return {
        month: key.split("-")[1],
        year: key.split("-")[0],
        chatCount: activityByMonth[key],
      };
    });

    console.log("🚀 ~ data ~ data:", data);

    return data;
  } catch (error : any) {
    console.log("🚀 ~ getActivityByYear ~ error:", error);
    throw new Error(error);
  }
}; */

/* 
 <Line
            key={year as string}
            type="monotone"
            dataKey={year as string}
            stroke={colorLines[index]}
            className="fill-primary"
            activeDot={{ r: 8 }}
          />
*/

export default {
  getChatsRealtime,
  getMessagesChat,
  insertMessage,
  updateStatus,
  getTotalChats,
  getPendingChats,
  calcAvgTimeResponse,
  getActivityByYear,
};
