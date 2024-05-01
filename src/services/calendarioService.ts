import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  getDoc,
} from "firebase/firestore";
import { FirebaseDB } from "../firebase/config";

const getAllEventos = async (gestion: any) => {
  console.log(gestion);
  const dataRef = collection(
    FirebaseDB,
    "CALENDARIO",
    gestion.gestion + "-" + gestion.tipo,
    "actividades"
  );
  const querySnapshot = await getDocs(dataRef);
  const eventos = querySnapshot.docs.map((doc) => {
    return {
      ...doc.data(),
      id: doc.id,
    };
  });

  console.log(eventos);

  return eventos;
};

/* const getAllEventos = async (gestion, pageSize, startAfterDoc) => {
    const dataRef = collection(FirebaseDB, "FAQ");

    //let query = dataRef.orderBy("campoOrden", "asc"); // Reemplaza "campoOrden" con el campo que quieras ordenar

    if (startAfterDoc) {
        query = query.startAfter(startAfterDoc);
    }

    query = query.limit(pageSize);

    const querySnapshot = await getDocs(query);

    const eventos = querySnapshot.docs.map((doc) => {
        return {
            ...doc.data(),
            idEvento: doc.id,
        }
    });

    return {
        eventos,
        lastDoc: querySnapshot.docs[querySnapshot.docs.length - 1], // Guardamos la última referencia de documento para la siguiente página
    };
}; */

const getEvento = async (gestion: any, id: any) => {
  const docRef = doc(FirebaseDB, "CALENDARIO", gestion, "actividades", id + "");
  const docSnap = await getDoc(docRef);
  const evento = { ...docSnap.data(), id: docSnap.id };
  return evento;
};

const insertEvento = async (docum: any, evento: any) => {
  console.log({ docum, evento });
  try {
    await addDoc(
      collection(FirebaseDB, "CALENDARIO", docum, "actividades"),
      evento
    );
  } catch (error: any) {
    console.error("Error al insertar evento", error);
    throw new Error("No se pudo insertar el evento");
  }
};

const deleteEvento = async (gestion: any, id: any) => {
  try {
    const docRef = doc(
      FirebaseDB,
      "CALENDARIO",
      gestion,
      "actividades",
      id + ""
    );
    await deleteDoc(docRef);
  } catch (error: any) {
    console.error("Error al eliminar evento:", error);
    throw new Error("No se pudo eliminar el evento");
  }
};

const updateEvento = async (gestion: any, evento: any) => {
  try {
    const docRef = doc(
      FirebaseDB,
      "CALENDARIO",
      gestion,
      "actividades",
      evento.idEvento + ""
    );
    await updateDoc(docRef, evento);
  } catch (error: any) {
    console.error("Error al actualizar evento", error);
    throw new Error("No se pudo actualizar el evento");
  }
};

export default {
  getAllEventos,
  getEvento,
  insertEvento,
  updateEvento,
  deleteEvento,
};
