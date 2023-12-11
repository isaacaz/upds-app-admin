import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  getDoc,
  query,
  orderBy,
  startAt,
  endAt,
  limit,
} from "firebase/firestore";

import { FirebaseDB } from "../firebase";
import { INotification } from "../types/notification/notification";

type GetAllDataQueryParams = {
  q?: string;
  limitResults?: number;
};

const DB_NOTIFICATIONS_KEY = "NOTIFICATIONS";

const getAllData = async ({ q, limitResults }: GetAllDataQueryParams) => {
  try {
    const dataRef = collection(FirebaseDB, DB_NOTIFICATIONS_KEY);
    const queryFilters: any[] = [];

    /*     queryFilters.push(orderBy("date", "desc"));
     */
    console.log(2);
    if (q) {
      queryFilters.push(orderBy("title"), startAt(q), endAt(q + "\uf8ff"));
    }

    if (limitResults) {
      queryFilters.push(limit(limitResults));
    }

    const finalQuery = query(dataRef, ...queryFilters);

    console.log(3);
    const querySnapshot = await getDocs(finalQuery);

    //@ts-ignore
    const data: INotification[] = querySnapshot.docs.map((doc) => {
      const data = doc.data() as INotification;

      return {
        ...data,
        //@ts-ignore
        date: data.date ? new Date(data.date.toDate()) : null,
        id: doc.id,
      };
    });
    console.log(4);

    return data;
  } catch (e) {
    console.error(e);
  }
};

type GetAllDataFilterParams = {
  q?: string;
  limitResults?: number;
};

const getAllDataFilter = async ({
  q,
  limitResults,
}: GetAllDataFilterParams) => {
  try {
    const dataRef = collection(FirebaseDB, DB_NOTIFICATIONS_KEY);
    const queryFilters: any[] = [];

    queryFilters.push(orderBy("title", "asc"));

    if (q) {
      queryFilters.push(orderBy("title"), startAt(q), endAt(q + "\uf8ff"));
    }

    if (limitResults) {
      queryFilters.push(limit(limitResults));
    }

    const finalQuery = query(dataRef, ...queryFilters);

    const querySnapshot = await getDocs(finalQuery);
    const data: any[] = querySnapshot.docs.map((doc) => {
      const data = doc.data() as any;

      return {
        ...data,
        date: new Date(data.date.toDate()),
        id: doc.id,
      };
    });

    return data;
  } catch (e) {
    console.error(e);
  }
};

const getData = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, DB_NOTIFICATIONS_KEY, id + "");
    const docSnap = await getDoc(docRef);

    const data = docSnap.data() as any;
    return {
      ...data,
      date: new Date(data.date.toDate()),
      id: docSnap.id,
    };
  } catch (e) {
    console.error(e);
    throw new Error("Error getting data");
  }
};

const insertData = async (data: any) => {
  try {
    const doc = await addDoc(
      collection(FirebaseDB, DB_NOTIFICATIONS_KEY),
      data
    );
    return doc.id;
  } catch (e) {
    console.error(e);
    throw new Error("Error inserting data");
  }
};

const deleteData = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, DB_NOTIFICATIONS_KEY, id + "");
    await deleteDoc(docRef);
  } catch (error: any) {
    console.error("Error deleting:", error);
    throw new Error("Could not delete");
  }
};

const updateData = async (data: Partial<any>) => {
  try {
    const id = data.id;
    delete data.id;
    const docRef = doc(FirebaseDB, DB_NOTIFICATIONS_KEY, id + "");
    await updateDoc(docRef, data as any);
  } catch (error: any) {
    console.error("Error updating", error);
    throw new Error("Could not update");
  }
};

export default {
  getAllData,
  getAllDataFilter,
  getData,
  insertData,
  updateData,
  deleteData,
};
