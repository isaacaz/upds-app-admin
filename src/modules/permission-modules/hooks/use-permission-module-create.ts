import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PermissionModule } from "../data/schema";
import permissionsModuleService from "../services/permissions-module-service";

export const usePermissionModuleCreate = () => {
  const client = useQueryClient();

  const permissionModuleCreateMutation = useMutation({
    mutationFn: (data: PermissionModule) =>
      toast.promise(permissionsModuleService.create(data), {
        loading: "Creando modulo permiso...",
        error: "Error xd",
        success: "Modulo permiso creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["permission-modules"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    permissionModuleCreateMutation,
  };
};
