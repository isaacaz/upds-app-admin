import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  setDoc,
} from "firebase/firestore";
import { FirebaseDB } from "@/firebase";
import permissionsService from "../../permissions/services/permissions-service";
import { PermissionModule } from "../data/schema";

const FIREBASE_KEY = "PERMISSION_MODULES";

const getAll = async () => {
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const snapshot = await getDocs(dataRef);

  const data = snapshot.docs.map((doc) => {
    const data = doc.data();
    const id = doc.id;

    return {
      id,
      ...data,
    } as PermissionModule;
  });
  return data;
};

const getById = async (id: string) => {
  try {
    const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
    const docSnap = await getDoc(dataRef);

    if (!docSnap.exists()) throw new Error("Document not found");

    return docSnap.data();
  } catch (e: any) {
    console.log("🚀 ~ getDocById ~ e:", e);
    throw e;
  }
};

const getAllWithPermissions = async () => {
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const snapshot = await getDocs(dataRef);

  const data = await Promise.all(
    snapshot.docs.map(async (doc) => {
      const data = doc.data();
      const id = doc.id;

      const permissions = await permissionsService.getByPermissionModule(id);

      return {
        id,
        ...data,
        permissions,
      } as PermissionModule;
    })
  );
  return data;
};

const create = async (data: PermissionModule) => {
  try {
    const document = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return document.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const insertWithId = async (data: PermissionModule) => {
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
  getAllWithPermissions,
  getById,
  create,
  insertWithId,
};
