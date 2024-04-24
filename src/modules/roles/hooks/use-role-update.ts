import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Role } from "../data/schema";
import roleService from "../services/role-service";

export const useRoleUpdate = () => {
  const client = useQueryClient();

  const roleUpdateMutation = useMutation({
    mutationFn: (data: Role) =>
      toast.promise(roleService.update(data), {
        loading: "Actualizando rol..",
        error: "Error xd",
        success: "Rol  actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["roles"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return {
    roleUpdateMutation,
  };
};
