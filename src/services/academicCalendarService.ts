import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  getDoc,
  query,
  where,
  and,
  or,
} from "firebase/firestore";

import { IReservation } from "../types/reserve/reserve";
import { startOfMonth } from "date-fns";
import { FirebaseDB } from "../firebase";
import {
  IAcademicCalendar,
  TTypeCalendar,
} from "../types/academic-calendar/academic-calendar";

const DB_CALENDAR_KEY = "ACADEMIC_CALENDAR";

type GetAllDataQueryParams = {
  typeCalendar?: TTypeCalendar;
  selectedDate?: Date;
};

const getAllDataQuery = async ({
  typeCalendar,
  selectedDate,
}: GetAllDataQueryParams = {}) => {
  try {
    const dataRef = collection(FirebaseDB, DB_CALENDAR_KEY);

    const queryFilters: any[] = [];

    /* queryFilters.push() */

    if (typeCalendar && typeCalendar !== 'Todos') {
      if (selectedDate) {
        const startDate = startOfMonth(selectedDate);

        queryFilters.push(
          and(
            where("typeCalendar", 'array-contains', typeCalendar),
            or(
              and(
                where("startDetail.year", "==", startDate.getFullYear()),
                where("startDetail.month", "==", startDate.getMonth())
              ),
              and(
                where("endDetail.year", "==", startDate.getFullYear()),
                where("endDetail.month", "==", startDate.getMonth())
              )
            )
          )
        );

      }
    } else {
      if (selectedDate) {
        const startDate = startOfMonth(selectedDate);

        queryFilters.push(
          and(
            or(
              and(
                where("startDetail.year", "==", startDate.getFullYear()),
                where("startDetail.month", "==", startDate.getMonth())
              ),
              and(
                where("endDetail.year", "==", startDate.getFullYear()),
                where("endDetail.month", "==", startDate.getMonth())
              )
            )
          )
        );
      } else {
        //     queryFilters.push(where("idcondominium", "==", idcondominium));
      }
    }



    const finalQuery = query(dataRef, ...queryFilters);

    const querySnapshot = await getDocs(finalQuery);

    const dataPromises: Promise<IReservation>[] = querySnapshot.docs.map(
      async (doc) => {
        const data = doc.data() as IReservation;

        return {
          ...data,
          //@ts-ignore
          start: new Date(data.start.toDate()),
          //@ts-ignore
          end: new Date(data.end.toDate()),
          id: doc.id,
        };
      }
    );

    const data = await Promise.all(dataPromises);
    console.log(data);
    return data;
  }
  catch (e: any) {
    console.log(e);
  }
}

const getData = async (id: string) => {
  const docRef = doc(FirebaseDB, DB_CALENDAR_KEY, id + "");
  const docSnap = await getDoc(docRef);
  const data = {
    ...(docSnap.data() as IReservation),
    id: docSnap.id,
  } as IReservation;
  return data;
};

const insertData = async (data: IAcademicCalendar) => {
  const document = await addDoc(collection(FirebaseDB, DB_CALENDAR_KEY), data);
  return document.id;
};

const deleteData = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, DB_CALENDAR_KEY, id + "");
    await deleteDoc(docRef);
  } catch (error: any) {
    console.error("Error al eliminar:", error);
    throw new Error("No se pudo eliminar");
  }
};

const updateData = async (data: Partial<IAcademicCalendar>) => {
  try {
    const id = data.id;
    delete data.id;
    const docRef = doc(FirebaseDB, DB_CALENDAR_KEY, id + "");
    await updateDoc(docRef, data as any);
  } catch (error: any) {
    console.error("Error al actualizar", error);
    throw new Error("No se pudo actualizar");
  }
};

export default {
  getAllDataQuery,
  getData,
  insertData,
  deleteData,
  updateData,
};
