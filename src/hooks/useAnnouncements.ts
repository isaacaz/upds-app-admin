import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import announcementService from "../services/annoucementService";
import { IAnnouncement } from "../types/announcement/announcement";
import storageService from "../services/storageService";
import { firebaseError } from "../firebase/errors";
import { LazyTableState } from "../pages/announcements";


type QueryType =
    | "announcementsQuery"
    | "announcementQuery";

type HookProps = {
    id?: string;
    params: {
        columnsFilter?: LazyTableState;
        q?: string,
        limitResults?: number
    };
    query?: QueryType[];
};

type PropsCreate = {
    data: IAnnouncement;
    files?: File[];
};
type PropsUpdate = {
    data: Partial<IAnnouncement>;
    files?: File[];
};


export const useAnnouncements = (props: HookProps) => {
    const client = useQueryClient();

    if (!props?.id && !props?.params) {
        throw new Error("Id or idcondominium is missing")
    }

    const { params, id = undefined, query } = props

    const announcementsQuery = useQuery({
        queryKey: [
            "announcements",
        ],
        queryFn: () => announcementService.getAllData(params),
        //staleTime: 1000 * 60 * 60,
        enabled: query?.includes("announcementsQuery"),
    });

    const announcementQuery = useQuery({
        queryKey: ["announcement", id || 'disabled'],
        queryFn: () => announcementService.getData(id || ""),
        enabled: !!id,
    });

    const announcementCreateMutation = useMutation({
        mutationFn: async (data: PropsCreate) => {
            const creacion = async () => {
                if (data.files?.length) {
                    const id = await announcementService.insertData(data.data);
                    const image = await storageService.onUploadFile(data.files[0], [id], "images");
                    await announcementService.updateData(
                        {
                            id,
                            image,
                            filename: data.files[0].name,
                        },
                    );
                } else {
                    const image = "https://www.upds.edu.bo/wp-content/uploads/2020/10/upds_logo-1-1-1.png"
                    const filename = "default-image.png"

                    await announcementService.insertData({
                        ...data.data,
                        image,
                        filename
                    });
                }
            };

            try {
                return await toast.promise(creacion(), {
                    loading: "Creando reserva....",
                    error: (e: any) =>
                        firebaseError[e.message] ||
                        e.message ||
                        "Hubo un error al crear la reserva",
                    success: "Reserva creada con éxito",
                });
            } catch (e: any) {
                throw new Error(
                    firebaseError[e.message] ||
                    e.message ||
                    "Hubo un error al crear la reserva"
                );
            }
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["announcements"],
            });
        },
        onError: (error: any) => {
            console.log(error);
            return error;
        },
    });

    const announcementUpdateMutation = useMutation({
        mutationFn: (data: PropsUpdate) => {
            const creacion = async () => {
                if (!data.data) throw new Error("Informacion invalida");

                if (!data.data.id)
                    throw new Error("Informacion invalida. No se encontrol el id");

                if (
                    data.files?.length
                ) {
                    const image = await storageService.onUploadFile(
                        data.files[0],
                        [data.data.id],
                        "images"
                    );
                    await announcementService.updateData({
                        ...data.data,
                        image,
                        filename: data.files[0].name,
                    });
                } else {
                    await announcementService.updateData(data.data);
                }
            };

            return toast.promise(creacion(), {
                loading: "Actualizando reserva....",
                error: (e: any) =>
                    e.message || "Hubo un error al actualizar la reserva",
                success: "Reserva actualizada con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["announcements"],
            });
        },
        onError: (error: any) => {
            console.log(error.message, "ERROR UPDATE");
            return error.message;
        },
    });

    const announcementDeleteMutation = useMutation({
        mutationFn: (id: string) => {
            return toast.promise(announcementService.deleteData(id), {
                loading: "Eliminando anuncio....",
                error: "Hubo un error al eliminar el anuncio",
                success: "Anuncio eliminado con éxito",
            });
        },
        onSuccess: () => {
            client.invalidateQueries({
                queryKey: ["announcements"],
            });
        },
        onError: (error: any) => {
            console.log(error);
        },
    });

    return {
        announcementsQuery,
        announcementQuery,
        announcementCreateMutation,
        announcementUpdateMutation,
        announcementDeleteMutation,
    };
};
