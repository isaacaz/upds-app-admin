import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import announcementService from "../services/annoucementService";
import { IAnnouncement } from "../types/announcement/announcement";
import storageService from "../services/storageService";
import { firebaseError } from "../firebase/errors";
import { LazyTableState } from "../pages/announcements";
import { TUploadFile } from "../types/storage/storage";
import cloudMessaginService from "../services/cloudMessaginService";
import { extractPlainText } from "../helpers/extractPlainText";
import { useNotifications } from "./useNotifications";
import { INotification } from "../types/notification/notification";

type QueryType = "announcementsQuery" | "announcementQuery";

type HookProps = {
  id?: string;
  params: {
    columnsFilter?: LazyTableState;
    q?: string;
    limitResults?: number;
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
  const { notificationCreateMutation } = useNotifications({
    params: {}
  })
  if (!props?.id && !props?.params) {
    throw new Error("Id or idcondominium is missing");
  }

  const { params, id = undefined, query } = props;

  const announcementsQuery = useQuery({
    queryKey: ["announcements"],
    queryFn: () => announcementService.getAllData(params),
    //staleTime: 1000 * 60 * 60,
    enabled: query?.includes("announcementsQuery"),
  });

  const announcementQuery = useQuery({
    queryKey: ["announcement", id || "disabled"],
    queryFn: () => announcementService.getData(id || ""),
    enabled: !!id,
  });

  const announcementCreateMutation = useMutation({
    mutationFn: async (data: PropsCreate) => {
      const creacion = async () => {
        let urlImage = "https://firebasestorage.googleapis.com/v0/b/upds-app-5acec.appspot.com/o/images%2Fdefault-image.JPG?alt=media&token=3358b6f6-65b7-49fb-8e28-a57aea712985"
        let id: string;

        if (data.files?.length) {
          id = await announcementService.insertData(data.data);

          const PromiseImages = data.files.map(async (file) => {
            return await storageService.onUploadFile(
              file,
              [id, file.name],
              "images"
            );
          });

          const images = await Promise.all(PromiseImages);

          await announcementService.updateData({
            id,
            image: images[0],
            images,
            filename: data.files[0].name,
          });

          urlImage = images[0].url
        } else {
          const image = {
            filename: "default-image.jpg",
            ref: "images/default-image.JPG",
            url: "https://firebasestorage.googleapis.com/v0/b/upds-app-5acec.appspot.com/o/images%2Fdefault-image.JPG?alt=media&token=3358b6f6-65b7-49fb-8e28-a57aea712985",
          };
          const filename = "default-image.png";

          id = await announcementService.insertData({
            ...data.data,
            image,
            images: [image],
            filename,
          });
        }

        const { title, description, date } = data.data

        const body = extractPlainText(description);

        const notification: INotification = {
          title,
          body,
          to: `announcements/${id}`,
          image: urlImage,
          date,
        };

        await notificationCreateMutation.mutateAsync(notification);
      };

      try {
        return await toast.promise(creacion(), {
          loading: "Creando Comunicado....",
          error: (e: any) =>
            firebaseError[e.message] ||
            e.message ||
            "Hubo un error al crear el comunicado",
          success: "Comunicado creado con éxito",
        });
      } catch (e: any) {
        throw new Error(
          firebaseError[e.message] ||
          e.message ||
          "Hubo un error al crear el comunicado"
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
        if (data.files?.length) {
          const PromiseImages = data.files.map(async (file) => {
            return await storageService.onUploadFile(
              file,
              [data.data.id || "", file.name],
              "images"
            );
          });

          const images = await Promise.all(PromiseImages);

          await announcementService.updateData({
            id,
            image: images[0],
            images: [...(data.data.images || []), ...images],
            filename: data.files[0].name,
          });
        } else {
          if (data.data.images?.length) {
            await announcementService.updateData(data.data);
          } else {
            const image = {
              filename: "default-image.jpg",
              ref: "images/default-image.JPG",
              url: "https://firebasestorage.googleapis.com/v0/b/upds-app-5acec.appspot.com/o/images%2Fdefault-image.JPG?alt=media&token=3358b6f6-65b7-49fb-8e28-a57aea712985",
            };
            const filename = "default-image.png";

            await announcementService.updateData({
              ...data.data,
              image,
              images: [image],
              filename,
            });
          }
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
        loading: "Eliminando comunicado....",
        error: "Hubo un error al eliminar el comunicado",
        success: "Comunicado eliminado con éxito",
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

  const deleteImageMutation = useMutation({
    mutationFn: ({
      data,
      image,
    }: {
      data: IAnnouncement;
      image: TUploadFile;
    }) => {
      const deleteFile = async () => {
        if (image.ref !== "images/default-image.JPG") {
          await storageService.onDeleteFile(image.ref);
          const images = data.images.filter((img) => img.ref !== image.ref);
          await announcementService.updateData({
            id: data.id,
            images,
          });
        } else {
          if (data.images.length > 1) {
            const images = data.images.filter(
              (img) => img.ref !== "images/default-image.JPG"
            );
            await announcementService.updateData({
              id: data.id,
              images,
            });
          } else {
            throw new Error(
              "No puedes eliminar la imagen por defecto. Si estas intentando cambiar la imagen por defecto, primero actualiza el comunicado con las nuevas imagenes y luego eliminalo"
            );
          }
        }
      };

      return toast.promise(
        deleteFile(),
        {
          loading: "Eliminando imagen....",
          error: (e) => e.message || "Hubo un error al eliminar el comunicado",
          success: "Imagen eliminada",
        },
        {
          duration: 7000,
        }
      );
    },
    onSuccess: (x, data) => {
      console.log(x);
      client.invalidateQueries({
        queryKey: ["announcement", data.data.id],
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
    deleteImageMutation,
  };
};
