import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Role } from "../data/schema";
import roleService from "../services/role-service";

export const useRoleDelete = () => {
  const client = useQueryClient();

  const roleDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(roleService.remove(id), {
        loading: "Eliminando rol..",
        error: "Error xd",
        success: "Rol  eliminado exitosamente",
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
    roleDeleteMutation,
  };
};
