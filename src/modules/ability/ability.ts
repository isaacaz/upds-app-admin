import { defineAbility } from "@casl/ability";
import { Permission } from "../permissions/data/schema";
import { PermissionModule } from "../permission-modules/data/schema";

export const getAbility = (permissionModules: PermissionModule[]) => {
  return defineAbility((can) => {
    permissionModules.forEach((permissionModule) => {
      permissionModule.permissions.forEach((permission: Permission) => {
        can(permission.type, permissionModule.name);
      });
    });
  });
};
