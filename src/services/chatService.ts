import { collection, getDocs, addDoc, orderBy, limit, doc, query, onSnapshot, Timestamp, updateDoc } from "firebase/firestore";
import { FirebaseDB } from "../firebase/config";

export const getAllData = async () => {
    const dataRef = collection(FirebaseDB, "CHATS").id("Bopy07q62FQkCbsaDnV3");

    const querySnapshot = await getDocs(dataRef);
    const dataDB = querySnapshot.docs.map((doc) => {
        return {
            id: doc.id,
            ...doc.data()
        }
    });

    console.log(dataDB)
    return dataDB;
};

export const getMensajesChat = async (chatId, setData) => {

    const chatRef = doc(FirebaseDB, "CHATS", chatId)

    const q = query(collection(chatRef, "messages"), orderBy("date", "desc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const messages = [];
        querySnapshot.forEach((doc) => {
            messages.push({
                ...doc.data(),
                id: doc.id
            })
        });

        messages.sort((a, b) => a.date - b.date);

        setData(messages)
    });
}


export const enviarMensaje = async (chatId, mensaje) => {
    const newMensaje = {
        message: mensaje.trim(),
        isSent: false,
        date: Timestamp.now(),
        device: "null",
        uname: "UPDS",
    };

    await addDoc(collection(FirebaseDB, `CHATS/${chatId}/messages`), newMensaje);
}
export const getChatsRealtime = async (setData, limite = 10) => {

    const chatRef = collection(FirebaseDB, "CHATS")

    const q = query(chatRef, orderBy("latestMessage", "desc"), limit(limite));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const chats = [];
        querySnapshot.forEach((doc) => {
            chats.push({
                ...doc.data(),
                id: doc.id
            })
        });

        setData(chats)
    });
}

export const updateStatusRead = async (chatId) => {
    const noticia = doc(FirebaseDB, "CHATS", chatId);
    await updateDoc(noticia, {
        isRead: 1
    });
}

export const getAllChatsOrderedByLastMessageDate = async (setData) => {
    const chatRef = collection(FirebaseDB, "CHATS");
    const q = query(chatRef);

    const unsubscribe = onSnapshot(q, async (querySnapshot) => {
        const chats = [];
        for (const doc of querySnapshot.docs) {
            const chatData = doc.data();
            const messagesRef = collection(doc.ref, "messages");
            const messagesQuery = query(messagesRef, orderBy("date", "desc"), limit(1));
            const messagesSnapshot = await getDocs(messagesQuery);

            let latestMessageDate = null;
            if (!messagesSnapshot.empty) {
                const messageData = messagesSnapshot.docs[0].data();
                latestMessageDate = messageData.date;
            }

            chats.push({
                id: doc.id,
                ...chatData,
                latestMessageDate,
            });
        }

        // Sort chats based on the latestMessageDate in descending order
        chats.sort((a, b) => b.latestMessageDate - a.latestMessageDate);

        setData(chats);
    });


};