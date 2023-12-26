import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { firebaseError } from "../firebase/errors";
import cloudMessaginService from "../services/cloudMessaginService";
import { INotification } from "../types/notification/notification";


type SendNotificationProps = {
  title: string;
  body: string;
  image?: string;
  to?: string;
};

export const useCloudMessaging = () => {

  const sendNotificationMutation = useMutation({
    mutationFn: async (data: SendNotificationProps) => {
      try {
        return await toast.promise(cloudMessaginService.sendNotification(data), {
          loading: "Reenviando Notificación....",
          error: (e: any) =>
            firebaseError[e.message] ||
            e.message ||
            "Hubo un error al crear la notificacion",
          success: "Notificación reenviada con éxito\nLos usuarios recibiran pronto la notificación",
        });
      } catch (e: any) {
        throw new Error(
          firebaseError[e.message] ||
          e.message ||
          "There was an error creating the notification"
        );
      }
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });



  return {
    sendNotificationMutation,
  };
};
