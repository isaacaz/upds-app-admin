import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc, getDoc } from "firebase/firestore";
import { FirebaseDB } from "../firebase/config";

const getAll = async () => {
    const dataRef = collection(FirebaseDB, "FAQ");
    const querySnapshot = await getDocs(dataRef);
    const eventos = querySnapshot.docs.map((doc) => {
        return {
            ...doc.data(),
            id: doc.id,
        }
    });

    return eventos;
};

const get = async (id) => {
    const docRef = doc(FirebaseDB, "FAQ", id + "");
    const docSnap = await getDoc(docRef);
    const evento = { ...docSnap.data(), id: docSnap.id }
    return evento;
}

const insert = async (faq) => {
    try {
        await addDoc(collection(FirebaseDB, "FAQ"), faq);
    } catch (error) {
        console.error("Error al insertar evento", error);
        throw new Error("No se pudo insertar el evento");
    }
}

const deleteDocum = async (id) => {
    try {
        const docRef = doc(FirebaseDB, "FAQ", id + "");
        await deleteDoc(docRef);
    } catch (error) {
        console.error("Error al eliminar evento:", error);
        throw new Error("No se pudo eliminar el evento");
    }
}

const update = async (evento) => {
    try {
        const docRef = doc(FirebaseDB, "FAQ", evento.id + "");
        await updateDoc(docRef, evento);
    } catch (error) {
        console.error("Error al actualizar evento", error);
        throw new Error("No se pudo actualizar el evento");
    }
}

export default {
    getAll,
    get,
    insert,
    update,
    deleteDocum
}
