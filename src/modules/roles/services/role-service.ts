import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { Role } from "../data/schema";
import { FirebaseDB } from "@/firebase";

const FIREBASE_KEY = "ROLES";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const snapshot = await getDocs(dataRef);

    const data = snapshot.docs.map((doc) => {
      const data = doc.data();
      const id = doc.id;

      return {
        id,
        ...data,
      } as Role;
    });

    return data;
  } catch (e: any) {
    console.error("Error al obtener los datos", e);
    throw new Error("Error al obtener los datos");
  }
};

const getById = async (id: string): Promise<Role> => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error("No se encontró el documento");

    const data = {
      ...docSnap.data(),
      id: docSnap.id,
    } as Role;

    return data;
  } catch (error: any) {
    console.error("Error al eliminar:", error);
    throw new Error("No se pudo eliminar");
  }
};

const create = async (data: Role) => {
  try {
    const doc = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return doc.id;
  } catch (e) {
    console.log(e);
    throw new Error("Error al insertar");
  }
};

const remove = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
    await deleteDoc(docRef);
  } catch (error: any) {
    console.error("Error al eliminar:", error);
    throw new Error("No se pudo eliminar");
  }
};

const update = async (data: Partial<Role>) => {
  try {
    const { id, ...rest } = data;
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
    await updateDoc(docRef, rest as any);
  } catch (error: any) {
    console.error("Error al actualizar", error);
    throw new Error("No se pudo actualizar");
  }
};

export default {
  getAll,
  getById,
  create,
  remove,
  update,
};
