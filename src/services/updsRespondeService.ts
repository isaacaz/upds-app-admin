import { collection, getDocs, addDoc, updateDoc, doc, getDoc } from "firebase/firestore";
import { FirebaseDB } from "../firebase/config";

export const getAllDataRealTime = async (setData) => {

    const chatRef = doc(FirebaseDB, "CHATS")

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

export const getAllData = async () => {
    const dataRef = collection(FirebaseDB, "CHATS");
    const querySnapshot = await getDocs(dataRef);
    const dataDB = querySnapshot.docs.map((doc) => {
        return {
            id: doc.id,
            ...doc.data()
        }
    });
    return dataDB;
};

// const getAllData = async () => {
//     const dataRef = collection(FirebaseDB, "UpdsResponde");
//     const q = query(dataRef, where("estado", "==", true));
//     const querySnapshot = await getDocs(q);
//     const dataDB = querySnapshot.docs.map((doc) => {
//         return {
//             id: doc.id,
//             ...doc.data()
//         }
//     });
//     return dataDB;
// };


export const setData = async (Banner) => {
    try {
        const docRef = await addDoc(collection(FirebaseDB, "UpdsResponde"), {
            ...Banner
        });
        console.log("Documento ID: ", docRef.id);
        return docRef.id;
    } catch (e) {
        console.error("Error agregar: ", e);
        return "";
    }
}


export const deleteData = async (id) => {
    const docRef = doc(FirebaseDB, "UpdsResponde", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        await updateDoc(docRef, { estado: false });
        console.log("actualizado ID:", id);
        return "exito";
    } else {
        console.log("id no existe");
        return "error";
    }
}

export const activateData = async (id) => {
    const docRef = doc(FirebaseDB, "UpdsResponde", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        await updateDoc(docRef, { estado: true });
        console.log("actualizado ID:", id);
        return "exito";
    } else {
        console.log("id no existe");
        return "error";
    }
}

export const getData = async (id) => {
    const docRef = doc(FirebaseDB, "UpdsResponde", id);
    const docSnap = await getDoc(docRef);
    return { id: docSnap.id, ...docSnap.data() };
}

// const updateData = async (id, Banner) => {
//     const banner = doc(FirebaseDB, "Banner", id);
//     await updateDoc(banner, {
//         ...Banner
//     });
//     console.log("actualizado ID: ", id);
// }

export const updateData = async (id, Respuesta) => {
    const bannerRef = doc(FirebaseDB, "UpdsResponde", id);
    const bannerSnap = await getDoc(bannerRef);
    if (bannerSnap.exists()) {
        await updateDoc(bannerRef, {
            respuesta: Respuesta.respuesta,
            urlMasInformacion: Respuesta.urlMasInformacion
        });
        console.log("actualizado ID: ", id);
        return "exito";
    } else {
        console.error("ID no existe ", id);
        return "error";
    }
}

export const updatePositionData = async (id, posicion) => {
    const docRef = doc(FirebaseDB, "Banner", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        await updateDoc(docRef, { posicion: posicion });
        console.log("posicion actualizado ID:", id);
        return "exito";
    } else {
        console.log("id no existe");
        return "error";
    }
}

export default { getAllData, setData, deleteData, updateData, getData, activateData, updatePositionData };