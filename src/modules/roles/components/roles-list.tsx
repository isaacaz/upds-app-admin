import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Edit2, User2Icon, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { FormPermissionRol } from "./form-permission-rol";
import React, { useState } from "react";
import { useRoles } from "../hooks/use-roles";
import { Role } from "../data/schema";

const RolesList = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | undefined>(undefined);

  const rolesQuery = useRoles();

  if (rolesQuery.isLoading) return <div>Cargando...</div>;
  if (rolesQuery.isError) return <div>Error...</div>;

  const roles = rolesQuery.data ?? [];

  const handleOpenRole = (role?: Role) => {
    setSelectedRole(role);
    setOpenDialog(true);
  };
  return (
    <>
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogTrigger asChild>
          {/*        {children} */}
          {/* <Button className="w-fit flex gap-2 ">
            Crear Nuevo <Plus size={15} />
          </Button> */}
        </DialogTrigger>
        <DialogContent className="max-w-none w-full md:w-[70%] ">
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
            <CardHeader className="flex flex-row items-center justify-between">
              <CardDescription>6 usuarios</CardDescription>

              <div className="flex gap-1">
                <Avatar className="w-8 h-8 border-background  border-2 ">
                  <AvatarFallback className="text-xs">
                    <User2Icon size={20} />
                  </AvatarFallback>
                </Avatar>

                <Avatar className="w-8 h-8 -ml-4 border-background  border-2">
                  <AvatarFallback className="text-xs">
                    <User2Icon size={20} />
                  </AvatarFallback>
                </Avatar>

                <Avatar className="w-8 h-8 -ml-4 border-background  border-2">
                  <AvatarFallback className="text-xs">
                    <User2Icon size={20} />
                  </AvatarFallback>
                </Avatar>

                <Avatar className="w-8 h-8 -ml-4 border-background border-2">
                  <AvatarFallback className="text-xs">+3</AvatarFallback>
                </Avatar>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid w-full items-center gap-4">
                <p>{role.name}</p>
                <Button
                  className="w-fit flex gap-2 "
                  onClick={() => handleOpenRole(role)}
                >
                  Editar <Edit2 size={15} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        <Card className="w-full flex-[1_1_350px] relative min-h-[12rem]">
          <CardContent className="p-6 grid  place-items-center  h-full ">
            <div className="flex flex-row justify-between items-center  w-full ">
              <div>
                <img
                  src="https://demos.pixinvent.com/vuexy-nuxtjs-admin-template/demo-1/_nuxt/girl-using-mobile.CKXBkoEQ.png"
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
      </ul>
    </>
  );
};
export default RolesList;
