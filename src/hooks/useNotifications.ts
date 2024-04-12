import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { firebaseError } from "../firebase/errors";
import notificationService from "../services/notificationService";
import cloudMessaginService from "../services/cloudMessaginService";
import { INotification } from "../types/notification/notification";
import { differenceInDays } from "date-fns";

type QueryType = "notificationsQuery" | "notificationQuery";

type HookProps = {
  id?: string;
  params: {
    //   columnsFilter?: LazyTableState;
    q?: string;
    limitResults?: number;
  };
  query?: QueryType[];
};

export const useNotifications = (props: HookProps) => {
  const client = useQueryClient();

  const { params, id = undefined, query } = props;

  const notificationsQuery = useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationService.getAllData(params),
    enabled: query?.includes("notificationsQuery"),
  });

  const notificationQuery = useQuery({
    queryKey: ["notification", id || "disabled"],
    queryFn: () => notificationService.getData(id || ""),
    enabled: !!id,
  });

  const notificationCreateMutation = useMutation({
    mutationFn: async (data: INotification) => {
      try {
        const onCreateNotification = async () => {
          await notificationService.insertData(data);

          if (differenceInDays(data.date, new Date()) <= 1) {
            const { title, body, to, image } = data;
            console.log(
              "🚀 ~ onCreateNotification ~ { title, body, to, image }:",
              { title, body, to, image }
            );

            await cloudMessaginService.sendNotification({
              title,
              body,
              to,
              image,
            });
          }
        };

        return await toast.promise(onCreateNotification(), {
          loading: "Creando Notificacion....",
          error: (e: any) =>
            firebaseError[e.message] ||
            e.message ||
            "Hubo un error al crear la notificacion",
          success:
            "Notificacion creada con exito\nLos usuarios recibiran pronto la notificacion",
        });
      } catch (e: any) {
        throw new Error(
          firebaseError[e.message] ||
            e.message ||
            "There was an error creating the notification"
        );
      }
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  const notificationUpdateMutation = useMutation({
    mutationFn: (data: any) => {
      return toast.promise(notificationService.updateData(data), {
        loading: "Updating notification....",
        error: (e: any) =>
          e.message || "There was an error updating the notification",
        success: "Notification updated successfully",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
    onError: (error: any) => {
      console.log(error.message, "ERROR UPDATE");
      return error.message;
    },
  });

  const notificationDeleteMutation = useMutation({
    mutationFn: (id: string) => {
      return toast.promise(notificationService.deleteData(id), {
        loading: "Deleting notification....",
        error: "There was an error deleting the notification",
        success: "Notification deleted successfully",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
    onError: (error: any) => {
      console.log(error);
    },
  });

  return {
    notificationsQuery,
    notificationQuery,
    notificationCreateMutation,
    notificationUpdateMutation,
    notificationDeleteMutation,
  };
};
