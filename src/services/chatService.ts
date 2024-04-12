import {
  collection,
  orderBy,
  limit,
  query,
  onSnapshot,
  doc,
  addDoc,
  updateDoc,
} from "firebase/firestore";
import { FirebaseDB } from "../firebase/config";
import { IMessage } from "../types/chat/message";
import { IUserChat } from "../types/chat/user-chat";
import { MessageType } from "../modules/chat/data/schema";

export const getChatsRealtime = (setData: any, limitDocs = 10) => {
  const chatRef = collection(FirebaseDB, "CHATS");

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
    const chatRef = doc(FirebaseDB, "CHATS", chatId);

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
  const noticia = doc(FirebaseDB, "CHATS", chatId);
  await updateDoc(noticia, {
    isRead: 1,
  });
};

export default {
  getChatsRealtime,
  getMessagesChat,
  insertMessage,
  updateStatus,
};
