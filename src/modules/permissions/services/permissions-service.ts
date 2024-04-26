import {
  FieldPath,
  addDoc,
  collection,
  documentId,
  getDocs,
  query,
  where,
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";
import { Permission } from "../data/schema";
import { FirebaseDB } from "@/firebase";
import permissionsModuleService from "@/modules/permission-modules/services/permissions-module-service";

const FIREBASE_KEY = "PERMISSIONS";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const snapshot = await getDocs(dataRef);

    const data = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data() as Permission;

        const permissionModule = await permissionsModuleService.getById(
          data.idPermissionModule
        );

        return {
          ...data,
          id: doc.id,
          permissionModule,
        } as Permission;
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
  const docSnap = await getDoc(dataRef);

  if (!docSnap.exists()) throw new Error("No such document!");

  const data = docSnap.data() as Permission;

  const permissionModule = await permissionsModuleService.getById(
    data.idPermissionModule
  );

  return {
    ...data,
    id: docSnap.id,
    permissionModule,
  } as Permission;
};

const getByArrayIds = async (ids: string[]) => {
  try {
    const data: Permission[] = await Promise.all(
      ids.map(async (id) => {
        return await getById(id);
      })
    );

    return data;
  } catch (e: any) {
    console.log("🚀 ~ getByArrayIds ~ e:", e);
    throw e;
  }
};

const create = async (data: Permission) => {
  try {
    const document = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return document.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const getByPermissionModule = async (id: string) => {
  try {
    const dataRef = query(
      collection(FirebaseDB, FIREBASE_KEY),
      where("idPermissionModule", "==", id)
    );
    const snapshot = await getDocs(dataRef);

    const data = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        id: doc.id,
        ...data,
      } as Permission;
    });

    return data;
  } catch (e: any) {
    console.log("🚀 ~ getByPermissionModule ~ e:", e);
    throw e;
  }
};

const insertWithId = async (data: Permission) => {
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
  create,
  getByPermissionModule,
  getByArrayIds,
  getById,
  insertWithId,
};
