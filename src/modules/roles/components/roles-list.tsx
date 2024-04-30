import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Edit2, User2Icon, Plus, Trash, HelpCircle, Info } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { FormPermissionRol } from "./form-permission-rol";
import React, { useState } from "react";
import { useRoles } from "../hooks/use-roles";
import { Role } from "../data/schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useRoleDelete } from "../hooks/use-role-delete";
import { confirm } from "@/modules/shared/components/confirm";
import { Can } from "@/modules/ability/can";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useUsersByRole } from "@/modules/users/hooks/use-users";
import { BASE_URL } from "@/lib/constants";

const RoleUserDescription = ({ idRol }: { idRol: string }) => {
  const userRolesQuery = useUsersByRole(idRol);

  const userRoles = userRolesQuery.data ?? [];
  const slicedRoles = userRoles.slice(0, 3);

  return (
    <>
      <CardDescription>{userRolesQuery.data?.length} usuarios</CardDescription>

      <div className="flex gap-1">
        {slicedRoles.map((user) => (
          <Tooltip key={user.id}>
            <TooltipTrigger>
              <Avatar className="w-8 h-8 border-background  border-2 ">
                <AvatarFallback className="text-xs">
                  <User2Icon size={20} />
                </AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent className="text-xs">{user.name}</TooltipContent>
          </Tooltip>
        ))}

        {userRoles.length > 3 && (
          <Avatar className="w-8 h-8 -ml-4 border-background border-2">
            <AvatarFallback className="text-xs">+3</AvatarFallback>
          </Avatar>
        )}
      </div>
    </>
  );
};

const RolesList = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | undefined>(undefined);

  const rolesQuery = useRoles();
  const { roleDeleteMutation } = useRoleDelete();

  const [alertDialogDelete, setalertDialogDelete] = useState(false);

  if (rolesQuery.isLoading) return <div>Cargando...</div>;
  if (rolesQuery.isError) return <div>Error...</div>;

  const roles = rolesQuery.data ?? [];

  const handleOpenRole = (role?: Role) => {
    setSelectedRole(role);
    setOpenDialog(true);
  };

  return (
    <>
      <AlertDialog open={alertDialogDelete} onOpenChange={setalertDialogDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmacion</AlertDialogTitle>
            <AlertDialogDescription>
              ¿Estas seguro de que deseas eliminar este registro?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction>xd</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-none w-full md:w-[70%] max-h-[90%] overflow-y-auto p-0">
          <FormPermissionRol
            initialData={selectedRole}
            navigateToListOnSubmit={false}
            onSuccess={() => setOpenDialog(false)}
          />
        </DialogContent>
      </Dialog>

      <ul className="flex flex-wrap gap-2 ">
        {roles.map((role) => (
          <Card key={role.id} className="w-full flex-[1_1_350px] min-h-[12rem]">
            <CardHeader className="flex flex-row items-center justify-between h-16">
              <RoleUserDescription idRol={role.id ?? ""} />
            </CardHeader>
            <CardContent>
              <div className="grid w-full items-center gap-4">
                <p className="flex-1 h-full">
                  {role.name}
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="inline size-4 ml-2" />
                    </TooltipTrigger>

                    <TooltipContent className="max-w-96">
                      {role.description}
                    </TooltipContent>
                  </Tooltip>
                </p>

                <div className="flex gap-2">
                  <Can I="ACTUALIZAR" a="ROL">
                    <Button
                      className="w-fit flex gap-2 "
                      onClick={() => handleOpenRole(role)}
                    >
                      <Edit2 size={15} />
                    </Button>
                  </Can>

                  <Can I="ELIMINAR" a="ROL">
                    <Button
                      variant="destructive"
                      className="w-fit flex gap-2 "
                      onClick={async () => {
                        if (
                          await confirm({
                            description:
                              "¿Estas seguro de que deseas eliminar este registro?",
                          })
                        ) {
                          roleDeleteMutation.mutate(role.id ?? "");
                        }
                      }}
                    >
                      <Trash size={15} />
                    </Button>
                  </Can>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Can I="CREAR" a="ROL">
          <Card className="w-full flex-[1_1_350px] relative min-h-[12rem]">
            <CardContent className="p-6 grid  place-items-center  h-full ">
              <div className="flex flex-row justify-between items-center  w-full ">
                <div>
                  <img
                    src={`${BASE_URL}/img/user-guard.png`}
                    alt=""
                    className="absolute bottom-0 left-9 h-40"
                  />
                </div>

                <div className="flex flex-col items-end gap-3">
                  <Button
                    className="w-fit flex gap-2 "
                    onClick={() => handleOpenRole()}
                  >
                    Crear Nuevo <Plus size={15} />
                  </Button>

                  <p className="text-xs max-w-[7rem] text-right ">
                    Crear un nuevo rol si no existe
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Can>
      </ul>
    </>
  );
};
export default RolesList;
