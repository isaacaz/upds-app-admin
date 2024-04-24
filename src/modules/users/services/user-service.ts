import { addDoc, collection, getDocs } from "firebase/firestore";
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

        const rol = await roleService.getById(data.idrol);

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

const create = async (data: UserWithoutId) => {
  try {
    const document = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return document.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

export default {
  getAll,
  create,
};
