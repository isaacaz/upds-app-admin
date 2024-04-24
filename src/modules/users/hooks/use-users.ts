import { useQuery } from "@tanstack/react-query";
import userService from "../services/user-service";

export const useUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: userService.getAll,
    staleTime: 1000 * 60 * 60,
  });
