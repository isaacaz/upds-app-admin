"use client";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SaveIcon, Trash } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { roleSchema, Role } from "../data/schema";
import { Checkbox } from "@/components/ui/checkbox";

import { useNavigate } from "react-router-dom";
import { useRoleCreate } from "../hooks/use-role-create";
import { usePermissionsModuleWithPermissions } from "@/modules/permission-modules/hooks/use-permissions-module";
import { useRoleUpdate } from "../hooks/use-role-update";

type PermissionRoleFormValues = Role;

interface SubjectFormProps {
  initialData?: any | null;
  navigateToListOnSubmit?: boolean;
  onSuccess?: (data: any) => void;
}

export const FormPermissionRol: React.FC<SubjectFormProps> = ({
  initialData,
  navigateToListOnSubmit,
  onSuccess,
}) => {
  const navigate = useNavigate();

  const { roleCreateMutation } = useRoleCreate();
  const { roleUpdateMutation } = useRoleUpdate();
  /* const { subjectCreateMutation } = useSubjectCreate()
  const { subjectUpdateMutation } = useSubjectUpdate() */
  const permissionsModuleQuery = usePermissionsModuleWithPermissions();

  const permissionModule = permissionsModuleQuery.data ?? [];

  const [open, setOpen] = useState(false);

  const title = initialData ? "Editar rol" : "Agregar nuevo rol";
  const description = initialData ? "Editar una rol." : "Agregar nueva rol";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData
    ? initialData
    : {
        state: true,
        idPermissions: [],
      };

  const form = useForm<PermissionRoleFormValues>({
    resolver: zodResolver(roleSchema),
    defaultValues,
  });

  const checkedPermissions = form.watch("idPermissions");

  const onSubmit = async (data: PermissionRoleFormValues) => {
    try {
      if (initialData) {
        onSuccess && onSuccess(await roleUpdateMutation.mutateAsync(data));
      } else {
        onSuccess && onSuccess(await roleCreateMutation.mutateAsync(data));
      }
      if (navigateToListOnSubmit) navigate("/roles");
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
      </div>

      <Separator />

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-8"
        >
          <div className=" ">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      // disabled={subjectCreateMutation.isPending}
                      placeholder="Nombre del Rol"
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div>
            <p className="mb-4">Permisos</p>
            {permissionModule.map((module) => (
              <div
                className="flex flex-wrap justify-between items-center  py-4 border-t border-b"
                key={module.id}
              >
                <p className="flex-[1_1_20rem]">{module.name}</p>

                <div className="flex gap-4 flex-1 flex-wrap">
                  {module.permissions
                    .toSorted((a, b) => a.name.localeCompare(b.name))
                    .map((permission) => (
                      <div
                        className="flex items-center gap-1"
                        key={permission.id}
                      >
                        <Checkbox
                          checked={
                            !!checkedPermissions.find((p) => p == permission.id)
                          }
                          onCheckedChange={(checked) => {
                            if (checked) {
                              form.setValue("idPermissions", [
                                ...checkedPermissions,
                                permission.id ?? "",
                              ]);
                            } else {
                              form.setValue(
                                "idPermissions",
                                checkedPermissions.filter(
                                  (p) => p != permission.id
                                )
                              );
                            }
                          }}
                        />
                        <label className="max-w-[12rem] truncate">
                          {permission.title}
                        </label>
                      </div>
                    ))}
                </div>
              </div>
            ))}

            <small className="text-sm font-medium text-destructive">
              {form.formState.errors?.idPermissions?.message}
            </small>
          </div>

          <div className="flex justify-end items-center">
            <div className="flex items-center gap-2">
              {initialData && (
                <Button
                  //disabled={subjectCreateMutation.isPending}
                  disabled={false}
                  variant="destructive"
                  type="button"
                  onClick={() => setOpen(true)}
                >
                  Eliminar <Trash className="h-4 w-4 ml-2" />
                </Button>
              )}

              <Button
                //disabled={subjectCreateMutation.isPending}
                disabled={false}
                type="button"
                onClick={() => form.handleSubmit(onSubmit)()}
              >
                {action} <SaveIcon className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
};
