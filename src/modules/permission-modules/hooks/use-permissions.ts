/* 
import { useQuery } from "@tanstack/react-query";
import permissionsService from "../services/permissions-service";

export const usePermissions = () =>
  useQuery({
    queryKey: ["permissions"],
    queryFn: permissionsService.getAll,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
 */
