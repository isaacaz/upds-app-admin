import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Role } from "../data/schema";
import roleService from "../services/role-service";

export const useRoleCreate = () => {
  const client = useQueryClient();

  const roleCreateMutation = useMutation({
    mutationFn: (data: Role) =>
      toast.promise(roleService.create(data), {
        loading: "Creando rol..",
        error: "Error xd",
        success: "Rol  creada exitosamente",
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
    roleCreateMutation,
  };
};
