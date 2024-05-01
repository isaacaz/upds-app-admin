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
  getCountFromServer,
} from "firebase/firestore";

import { IReservation } from "../types/reserve/reserve";
import {
  addDays,
  addSeconds,
  endOfWeek,
  endOfYear,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from "date-fns";
import { FirebaseDB } from "../firebase";
import {
  IAcademicCalendar,
  TTypeCalendar,
} from "../types/academic-calendar/academic-calendar";

const FIREBASE_KEY = "ACADEMIC_CALENDAR";

const CACHE_TIME = addDays(new Date(), 7);

type GetAllDataQueryParams = {
  typeCalendar?: TTypeCalendar;
  selectedDate?: Date;
};

const getAllDataQuery = async ({
  typeCalendar,
  selectedDate,
}: GetAllDataQueryParams = {}) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);

    const queryFilters: any[] = [];

    /* queryFilters.push() */

    if (typeCalendar && typeCalendar !== "Todos") {
      if (selectedDate) {
        const startDate = startOfMonth(selectedDate);

        queryFilters.push(
          and(
            where("typeCalendar", "array-contains", typeCalendar),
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
  } catch (e: any) {
    console.log(e);
  }
};

const getData = async (id: string) => {
  const docRef = doc(FirebaseDB, FIREBASE_KEY, id + "");
  const docSnap = await getDoc(docRef);
  const data = {
    ...(docSnap.data() as IReservation),
    id: docSnap.id,
  } as IReservation;
  return data;
};

const insertData = async (data: IAcademicCalendar) => {
  const document = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
  return document.id;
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

const updateData = async (data: Partial<IAcademicCalendar>) => {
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

/* ANALITYCS */

const getTotalEvents = async () => {
  try {
    const chatRef = collection(FirebaseDB, FIREBASE_KEY);
    const q = query(chatRef);

    const snapshot = await getCountFromServer(q);

    return snapshot.data().count;
  } catch (error: any) {
    console.log("🚀 ~ getTotalEvents ~ error:", error);
    throw new Error(error);
  }
};

const getEventsByMonth = async (month: Date) => {
  try {
    const eventsRef = collection(FirebaseDB, FIREBASE_KEY);

    const q = query(
      eventsRef,
      where("start", ">=", new Date(month.getFullYear(), month.getMonth(), 1)),
      where(
        "start",
        "<",
        new Date(month.getFullYear(), month.getMonth() + 1, 1)
      )
    );

    const snapshot = await getDocs(q);

    const events = snapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as IAcademicCalendar)
    );

    return events;
  } catch (error: any) {
    console.log("Error al obtener eventos por mes:", error);
    throw error;
  }
};

const getEventsByWeek = async (date: Date) => {
  try {
    const eventsRef = collection(FirebaseDB, "ACADEMIC_CALENDAR");

    const startOfWeekDate = startOfWeek(date);
    const endOfWeekDate = endOfWeek(date);

    const q = query(
      eventsRef,
      where("start", ">=", startOfWeekDate),
      where("start", "<", endOfWeekDate)
    );

    const snapshot = await getDocs(q);

    const events = snapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as IAcademicCalendar)
    );

    return events;
  } catch (error: any) {
    console.log("Error al obtener eventos por semana:", error);
    throw error;
  }
};

export type EventsInRangeType = {
  start: Date;
  end: Date;
};

const getEventsInRange = async ({ start, end }: EventsInRangeType) => {
  try {
    const eventsRef = collection(FirebaseDB, FIREBASE_KEY);

    const q = query(
      eventsRef,
      where("start", ">=", start),
      where("start", "<", end)
    );

    const snapshot = await getDocs(q);

    const events = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        ...data,
        id: doc.id,
        start: data.start.toDate(),
        end: data.end.toDate(),
      } as IAcademicCalendar;
    });

    return events;
  } catch (error: any) {
    console.log("Error al obtener eventos por rango:", error);
    throw error;
  }
};

const CACHE_KEY = "CACHE-ANALITYCS-CALENDAR-";

interface CacheData<T> {
  cacheTime: string;
  data: T;
}

type AnalitycsCalendar = {
  month: string;
  presencial: number;
  semipresencial: number;
  eventos: number;
};

const getAnalitycsByYearFromCache = async (year: number) => {
  const CACHE_STORAGE = CACHE_KEY + year;

  const obj = JSON.parse(
    localStorage.getItem(CACHE_STORAGE) ?? "{}"
  ) as CacheData<AnalitycsCalendar[]>;
  console.log({
    cacheStore: new Date(obj.cacheTime),
    actual: new Date(),
    condition: new Date(obj.cacheTime) > new Date(),
  });

  if (new Date(obj.cacheTime) > new Date()) {
    return obj.data;
  } else {
    localStorage.removeItem(CACHE_STORAGE);
    return await getAnalitycsByYearAndTypeCalendar(new Date(year, 0, 1));
  }
};

const getAnalitycsByYearAndTypeCalendar = async (
  date: Date
): Promise<AnalitycsCalendar[]> => {
  try {
    const eventsRef = collection(FirebaseDB, FIREBASE_KEY);
    const CACHE_STORAGE = CACHE_KEY + date.getFullYear();

    const startYear = startOfYear(date);
    const endYear = endOfYear(date);

    if (localStorage.getItem(CACHE_STORAGE))
      return getAnalitycsByYearFromCache(startYear.getFullYear());

    const q = query(
      eventsRef,
      where("start", ">=", startYear),
      where("start", "<", endYear)
    );

    const snapshot = await getDocs(q);

    const months = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ];

    const eventsByMonthAndType = months.map((month) => ({
      month,
      presencial: 0,
      semipresencial: 0,
      eventos: 0,
    }));

    snapshot.forEach((doc) => {
      const data = doc.data();
      const start = data.start.toDate();
      const monthIndex = start.getMonth();

      if (data.typeCalendar.includes("Presencial")) {
        eventsByMonthAndType[monthIndex].presencial++;
      } else if (data.typeCalendar.includes("Semipresencial")) {
        eventsByMonthAndType[monthIndex].semipresencial++;
      } else if (data.typeCalendar.includes("Eventos")) {
        eventsByMonthAndType[monthIndex].eventos++;
      }
    });

    const sortedData = eventsByMonthAndType?.toSorted((a, b) => {
      const months = [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
      ];
      return months.indexOf(a.month) - months.indexOf(b.month);
    });

    localStorage.setItem(
      CACHE_STORAGE,
      JSON.stringify({
        cacheTime: CACHE_TIME,
        data: sortedData,
      })
    );

    return sortedData;
  } catch (error: any) {
    console.log(
      "Error al obtener análisis por año y tipo de calendario:",
      error
    );
    throw error;
  }
};

export default {
  getAllDataQuery,
  getData,
  insertData,
  deleteData,
  updateData,
  getEventsByMonth,
  getEventsByWeek,
  getEventsInRange,
  getTotalEvents,
  getAnalitycsByYearAndTypeCalendar,
};
