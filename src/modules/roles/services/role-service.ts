import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  setDoc,
} from "firebase/firestore";
import { Role } from "../data/schema";
import { FirebaseDB } from "@/firebase";

const FIREBASE_KEY = "ROLES";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const querySnapshot = query(dataRef, where("state", "==", true));
    const snapshot = await getDocs(querySnapshot);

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

const getById = async (id: string): Promise<Role | null> => {
  const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const docSnap = await getDoc(docRef);

  /* if (!docSnap.exists()) {
    const error = new Error("No se encontró un rol");
    //@ts-expect-error code is not in the Error type
    error.code = "role/not-found";

    throw error;
  } */

  if (!docSnap.exists()) return null;

  console.log("🚀 ~ getById ~ id:", id);
  const data = {
    ...docSnap.data(),
    id: docSnap.id,
  } as Role;
  console.log("🚀 ~ getById ~ id:", data);
  return data;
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
    //await deleteDoc(docRef);
    await updateDoc(docRef, {
      state: false,
    });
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

const insertWithId = async (data: Role) => {
  if (!data.id) return;

  try {
    const dataRef = doc(FirebaseDB, FIREBASE_KEY, data.id);

    const { id, ...dataWithoutId } = data;

    await setDoc(dataRef, dataWithoutId);
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

export default {
  getAll,
  getById,
  create,
  remove,
  update,
  insertWithId,
};
