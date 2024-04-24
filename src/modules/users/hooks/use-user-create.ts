import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { User, UserWithoutId } from "../data/schema";
import userService from "../services/user-service";

export const useUserCreate = () => {
  const client = useQueryClient();

  const userCreateMutation = useMutation({
    mutationFn: (data: UserWithoutId) =>
      toast.promise(userService.create(data), {
        loading: "Creando usuario...",
        error: "Error xd",
        success: "usuario creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    userCreateMutation,
  };
};
