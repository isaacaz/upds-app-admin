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
    orderBy,
    startAt,
    endAt,
    limit,
    startAfter
} from "firebase/firestore";
import { IAnnouncement } from "../types/announcement/announcement";
import { FirebaseDB } from "../firebase";
import { LazyTableState } from "../pages/announcements";

type GetAllDataQueryParams = {
    q?: string,
    limitResults?: number
}

const DB_ANNOUNCEMENTS_KEY = "ANNOUNCEMENTS"

const getAllData = async ({ q, limitResults }: GetAllDataQueryParams) => {
    try {
        const dataRef = collection(FirebaseDB, DB_ANNOUNCEMENTS_KEY);
        const queryFilters: any[] = [];

        //  queryFilters.push(where("idcondominiums", "array-contains", idcondominium));

        if (q) {
            queryFilters.push(orderBy('name'), startAt(q), endAt(q + '\uf8ff'));
        }

        if (limitResults) {
            queryFilters.push(limit(limitResults))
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
    q?: string,
    limitResults?: number
}

//https://firebase.google.com/docs/firestore/query-data/query-cursors?hl=es-419#use_a_document_snapshot_to_define_the_query_cursor
const getAllDataFilter = async ({ q, limitResults, columnsFilter }: GetAllDataFilterParams) => {
    try {
        const dataRef = collection(FirebaseDB, DB_ANNOUNCEMENTS_KEY);
        const queryFilters: any[] = [];

        //  queryFilters.push(where("idcondominiums", "array-contains", idcondominium));

        if (columnsFilter?.lastDocPagination) {
            queryFilters.push(startAfter(columnsFilter.lastDocPagination));
        }

        if (q) {
            queryFilters.push(orderBy('name'), startAt(q), endAt(q + '\uf8ff'));
        }

        if (limitResults) {
            queryFilters.push(limit(limitResults))
        }

        if (columnsFilter?.rows) {
            queryFilters.push(limit(columnsFilter.rows))
        }


        const finalQuery = query(dataRef, ...queryFilters);

        const querySnapshot = await getDocs(finalQuery);

        const documents = querySnapshot.docs;

        if (documents.length > 0) {
            const lastDoc = documents[documents.length - 1];
            return { data: documents, lastVisibleDoc: lastDoc };
        } else {
            // Si no hay documentos, indica que no hay más páginas
            return { data: [], lastVisibleDoc: null };
        }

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

const getData = async (id: string) => {
    const docRef = doc(FirebaseDB, DB_ANNOUNCEMENTS_KEY, id + "");
    const docSnap = await getDoc(docRef);
    console.log(id);

    const data = docSnap.data() as IAnnouncement;
    return {
        ...data,
        //@ts-ignore
        date: new Date(data.date.toDate()),
        id: docSnap.id,
    };
};

const insertData = async (data: IAnnouncement) => {
    const doc = await addDoc(collection(FirebaseDB, DB_ANNOUNCEMENTS_KEY), data);
    return doc.id;
};

const deleteData = async (id: string) => {
    try {
        const docRef = doc(FirebaseDB, DB_ANNOUNCEMENTS_KEY, id + "");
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
        const docRef = doc(FirebaseDB, DB_ANNOUNCEMENTS_KEY, id + "");
        await updateDoc(docRef, data as any);
    } catch (error: any) {
        console.error("Error al actualizar", error);
        throw new Error("No se pudo actualizar");
    }
};

export default {
    getAllData,
    getAllDataFilter,
    getData,
    insertData,
    updateData,
    deleteData
};
