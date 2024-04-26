import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { User, UserWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase";
import roleService from "@/modules/roles/services/role-service";

const FIREBASE_KEY = "USERS";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const snapshot = await getDocs(dataRef);

    const data = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data() as User;

        console.log("🚀 ~ getAll ~ data:", data);

        const rol = await roleService.getById(data.idRol);
        console.log("🚀 ~ getAll ~ rol:", {
          data,
          rol,
        });

        return {
          ...data,
          id: doc.id,
          rol,
        } as User;
      })
    );

    return data;
  } catch (e: any) {
    console.log("🚀 ~ getAll ~ e:", e);
    throw e;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("User not found");

  const data = snapshot.data() as User;

  const rol = await roleService.getById(data.idRol);

  return {
    ...data,
    id: snapshot.id,
    rol,
  } as User;
};

const getUsersByRole = async (idRol: string) => {
  console.log("🚀 ~ getUsersByRole ~ idRol:", idRol);
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const querySnapshot = query(dataRef, where("idRol", "==", idRol));

  const snapshot = await getDocs(querySnapshot);

  const data = snapshot.docs.map((doc) => {
    const data = doc.data() as User;

    return {
      ...data,
      id: doc.id,
    } as User;
  });
  console.log("🚀 ~ data ~ data:", data);

  return data;
};

const create = async (data: UserWithoutId) => {
  try {
    const document = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return document.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const update = async (data: Partial<User>) => {
  if (!data.id) return;

  try {
    await updateDoc(doc(FirebaseDB, FIREBASE_KEY, data.id), data);
    return data.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

export default {
  getAll,
  getById,
  create,
  update,
  getUsersByRole,
};
