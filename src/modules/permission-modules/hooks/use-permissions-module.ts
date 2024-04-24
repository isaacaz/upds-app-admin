import { useQuery } from "@tanstack/react-query";
import permissionsModuleService from "../services/permissions-module-service";

export const usePermissionsModule = () =>
  useQuery({
    queryKey: ["permission-modules"],
    queryFn: permissionsModuleService.getAll,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

export const usePermissionsModuleWithPermissions = () =>
  useQuery({
    queryKey: ["permission-modules"],
    queryFn: permissionsModuleService.getAllWithPermissions,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
