import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { firebaseError } from "../firebase/errors";
import notificationService from "../services/notificationService";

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
    mutationFn: async (data: any) => {
      try {
        return await toast.promise(notificationService.insertData(data), {
          loading: "Creating notification....",
          error: (e: any) =>
            firebaseError[e.message] ||
            e.message ||
            "There was an error creating the notification",
          success: "Notification created successfully",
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
