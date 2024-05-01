import { defineAbility } from "@casl/ability";

export const getAbility = (permissionModules: { [key: string]: string[] }) => {
  return defineAbility((can) => {
    Object.keys(permissionModules).forEach((module) => {
      permissionModules[module].forEach((permission) => {
        //console.log("permission:", permission, " MODULE:", module);
        can(permission, module);
      });
    });
  });
};
/* export const getAbility = (permissionModules: PermissionModule[]) => {
  return defineAbility((can) => {
    permissionModules.forEach((permissionModule) => {
      permissionModule.permissions.forEach((permission: Permission) => {
        console.log(
          "permission:",
          permission.type,
          " MODULE:",
          permissionModule.name
        );
        can(permission.type, permissionModule.name);
      });
    });
  });
}; */
