import { useQuery } from "@tanstack/react-query";
import userService from "../services/user-service";

export const useUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: userService.getAll,
    staleTime: 1000 * 60 * 60,
  });

export const useUser = (id: string) =>
  useQuery({
    queryKey: ["users", id],
    queryFn: () => userService.getById(id),
    staleTime: 1000 * 60 * 60,
  });

export const useUsersByRole = (idRol: string) =>
  useQuery({
    queryKey: ["users", "roles", idRol],
    queryFn: () => userService.getUsersByRole(idRol),
    staleTime: 1000 * 60 * 60,
  });
