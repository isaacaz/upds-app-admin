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
  getCountFromServer,
  where,
} from "firebase/firestore";
import { IAnnouncement } from "../types/announcement/announcement";
import { FirebaseDB } from "../firebase";
import { LazyTableState } from "../pages/announcements";
import { INotification } from "@/types/notification/notification";

type GetAllDataQueryParams = {
  q?: string;
  limitResults?: number;
};

const FIREBASE_KEY = "ANNOUNCEMENTS";

const getAllData = async ({ q, limitResults }: GetAllDataQueryParams) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: any[] = [];

    //  queryFilters.push(where("idcondominiums", "array-contains", idcondominium));
    queryFilters.push(orderBy("date", "desc"));

    if (q) {
      queryFilters.push(orderBy("name"), startAt(q), endAt(q + "\uf8ff"));
    }

    if (limitResults) {
      queryFilters.push(limit(limitResults));
    }

    const finalQuery = query(dataRef, ...queryFilters);

    const querySnapshot = await getDocs(finalQuery);
    const data: IAnnouncement[] = querySnapshot.docs.map((doc) => {
      const data = doc.data() as IAnnouncement;
      /*  const condominiums = await areaService.getData(data.idarea);
             const reservedBy = await userService.getData(data.idusuario); */

      return {
        ...data,
        //@ts-ignore
        date: new Date(data.date.toDate()),
        id: doc.id,
      };
    });

    return data;
  } catch (e) {
    console.log(e);
  }
};

type GetAllDataFilterParams = {
  columnsFilter?: LazyTableState;
  q?: string;
  limitResults?: number;
};

//https://firebase.google.com/docs/firestore/query-data/query-cursors?hl=es-419#use_a_document_snapshot_to_define_the_query_cursor
const getAllDataFilter = async ({
  q,
  limitResults,
  columnsFilter,
}: GetAllDataFilterParams) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: any[] = [];

    queryFilters.push(orderBy("title", "asc"));

    if (q) {
      queryFilters.push(orderBy("name"), startAt(q), endAt(q + "\uf8ff"));
    }

    if (limitResults) {
      queryFilters.push(limit(limitResults));
    }

    if (columnsFilter?.rows) {
      queryFilters.push(limit(columnsFilter.rows));
    }

    const finalQuery = query(dataRef, ...queryFilters);

    const querySnapshot = await getDocs(finalQuery);

    const data: IAnnouncement[] = querySnapshot.docs.map((doc) => {
      const data = doc.data() as IAnnouncement;

      return {
        ...data,
        //@ts-ignore
        date: new Date(data.date.toDate()),
        id: doc.id,
      };
    });

    return data;
  } catch (e) {
    console.log(e);
  }
};

const getData = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
    const docSnap = await getDoc(docRef);

    const data = docSnap.data() as IAnnouncement;
    return {
      ...data,
      //@ts-ignore
      date: new Date(data.date.toDate()),
      id: docSnap.id,
    };
  } catch (e) {
    console.log(e);
    throw new Error("Error al obtener data");
  }
};

const insertData = async (data: IAnnouncement) => {
  try {
    const doc = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return doc.id;
  } catch (e) {
    console.log(e);
    throw new Error("Error al insertar");
  }
};

const deleteData = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
    await deleteDoc(docRef);
  } catch (error: any) {
    console.error("Error al eliminar:", error);
    throw new Error("No se pudo eliminar");
  }
};

const updateData = async (data: Partial<IAnnouncement>) => {
  try {
    const id = data.id;
    delete data.id;
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
    await updateDoc(docRef, data as any);
  } catch (error: any) {
    console.error("Error al actualizar", error);
    throw new Error("No se pudo actualizar");
  }
};

const getTotalAnnouncements = async () => {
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

export type PriorityAnnouncementsParams = {
  type: "superpriority" | "priority";
};

const getPriorityTypeAnnouncements = async ({
  type = "priority",
}: PriorityAnnouncementsParams) => {
  try {
    const chatRef = collection(FirebaseDB, FIREBASE_KEY);
    const q = query(chatRef, orderBy("date", "desc"), where(type, "==", true));

    const snapshot = await getDocs(q);

    const data: IAnnouncement[] = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        ...data,
        date: new Date(data.date.toDate()),
        dateLimit: new Date(data?.dateLimit?.toDate()) ?? undefined,
        id: doc.id,
      } as IAnnouncement;
    });

    const newData = data.filter((announcement) =>
      type === "superpriority"
        ? announcement.dateLimit
          ? announcement.dateLimit >= new Date()
          : false
        : true
    );

    return newData;
  } catch (error: any) {
    console.log("🚀 ~ getSuperPriorityAnnouncements ~ error:", error);
    throw new Error(error);
  }
};

export default {
  getAllData,
  getAllDataFilter,
  getData,
  insertData,
  updateData,
  deleteData,
  getTotalAnnouncements,
  getPriorityTypeAnnouncements,
};
