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
    limit
} from "firebase/firestore";
import { IAnnouncement } from "../types/announcement/announcement";
import { FirebaseDB } from "../firebase";

type GetAllDataQueryParams = {
    q?: string,
    limitResults?: number
}

const getAllData = async ({ q, limitResults }: GetAllDataQueryParams) => {
    try {
        const dataRef = collection(FirebaseDB, "Announcements");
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
        const data: IAnnouncement[] = querySnapshot.docs.map((doc: any) => {
            const data = doc.data() as IAnnouncement;
            /*  const condominiums = await areaService.getData(data.idarea);
             const reservedBy = await userService.getData(data.idusuario); */

            return {
                ...data,
                //@ts-ignore
                start: new Date(data.start.toDate()),
                //@ts-ignore
                end: new Date(data.end.toDate()),
                id: doc.id,
            };
        });

        return data;
    } catch (e) {
        console.log(e);
    }
};

const getData = async (id: string) => {
    const docRef = doc(FirebaseDB, "Announcements", id + "");
    const docSnap = await getDoc(docRef);

    const data = docSnap.data() as IAnnouncement;
    return {
        ...data,
        //@ts-ignore
        start: new Date(data.start.toDate()),
        //@ts-ignore
        end: new Date(data.end.toDate()),
        id: docSnap.id,
    };
};

const insertData = async (data: IAnnouncement) => {
    const doc = await addDoc(collection(FirebaseDB, "Announcements"), data);
    return doc.id;
};

const deleteData = async (id: string) => {
    try {
        const docRef = doc(FirebaseDB, "Announcements", id + "");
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
        const docRef = doc(FirebaseDB, "Announcements", id + "");
        await updateDoc(docRef, data as any);
    } catch (error: any) {
        console.error("Error al actualizar", error);
        throw new Error("No se pudo actualizar");
    }
};

export default {
    getAllData,
    getData,
    insertData,
    updateData,
    deleteData
};
