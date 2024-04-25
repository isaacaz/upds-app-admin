import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  getDoc,
  query,
  getCountFromServer,
} from "firebase/firestore";
import { FirebaseDB } from "../firebase/config";

const FIREBASE_KEY = "FAQ";

const getAll = async () => {
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const querySnapshot = await getDocs(dataRef);
  const eventos = querySnapshot.docs.map((doc) => {
    return {
      ...doc.data(),
      id: doc.id,
    };
  });

  return eventos;
};

const get = async (id: any) => {
  const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
  const docSnap = await getDoc(docRef);
  const evento = { ...docSnap.data(), id: docSnap.id };
  return evento;
};

const insert = async (faq: any) => {
  try {
    await addDoc(collection(FirebaseDB, FIREBASE_KEY), faq);
  } catch (error: any) {
    console.error("Error al insertar evento", error);
    throw new Error("No se pudo insertar el evento");
  }
};

const deleteDocum = async (id: any) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
    await deleteDoc(docRef);
  } catch (error: any) {
    console.error("Error al eliminar evento:", error);
    throw new Error("No se pudo eliminar el evento");
  }
};

const update = async (evento: any) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, evento.id + "");
    await updateDoc(docRef, evento);
  } catch (error: any) {
    console.error("Error al actualizar evento", error);
    throw new Error("No se pudo actualizar el evento");
  }
};

const getTotalFaqs = async () => {
  try {
    const chatRef = collection(FirebaseDB, FIREBASE_KEY);
    const q = query(chatRef);

    const snapshot = await getCountFromServer(q);

    return snapshot.data().count;
  } catch (error: any) {
    console.log("🚀 ~ getTotalFaqs ~ error:", error);
    throw new Error(error);
  }
};

export default {
  getAll,
  get,
  insert,
  update,
  deleteDocum,
  getTotalFaqs,
};
