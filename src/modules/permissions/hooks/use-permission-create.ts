import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Permission } from "../data/schema";
import permissionsService from "../services/permissions-service";

export const usePermissionCreate = () => {
  const client = useQueryClient();

  const permissionCreateMutation = useMutation({
    mutationFn: (data: Permission) =>
      toast.promise(permissionsService.create(data), {
        loading: "Creando oferta de curso...",
        error: "Error xd",
        success: "Oferta de curso creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["permissions"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    permissionCreateMutation,
  };
};
