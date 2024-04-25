"use client";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SaveIcon, Trash, Info, InfoIcon } from "lucide-react";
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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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

  // Alert dialog for select all permissions to prevent accidental permissions
  const [alertDialogAllPermissionsSelect, setAlertDialogAllPermissionsSelect] =
    useState(false);
  console.log(
    "🚀 ~ alertDialogAllPermissionsSelect:",
    alertDialogAllPermissionsSelect
  );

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

  const allPermissions = permissionModule.flatMap((module) =>
    module.permissions.map((permission) => permission.id ?? "")
  );

  const isAllPermissionsSelected = permissionsModuleQuery.isLoading
    ? false
    : checkedPermissions.length === allPermissions.length;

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

  const unSelectAllPermissions = () => form.setValue("idPermissions", []);

  return (
    <>
      <AlertDialog
        open={alertDialogAllPermissionsSelect}
        onOpenChange={setAlertDialogAllPermissionsSelect}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Alerta</AlertDialogTitle>
            <AlertDialogDescription>
              Estas a punto de seleccionar todos los permisos, esto puede ser
              peligroso, ¿Estás seguro de querer continuar?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  form.setValue("idPermissions", allPermissions);
                  setAlertDialogAllPermissionsSelect(false);
                }}
              >
                Continuar
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="sticky top-0 bg-background px-8 pt-8 space-y-2">
        <div className="flex items-center justify-between ">
          <Heading title={title} description={description} />
        </div>

        <Separator />
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-8 px-8"
        >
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

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Descripcion</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    // disabled={subjectCreateMutation.isPending}
                    placeholder="Description del Rol"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="">
            <div className="flex justify-between items-center">
              <p className="mb-4">Permisos</p>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="allPermissions"
                  checked={isAllPermissionsSelected}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setAlertDialogAllPermissionsSelect(true);
                    } else unSelectAllPermissions();
                  }}
                />
                <label
                  htmlFor="allPermissions"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Seleccionar Todo
                </label>
              </div>
            </div>

            <div className=" ">
              {permissionModule.map((module) => (
                <div
                  className="flex flex-wrap justify-between items-center  py-4 border-t border-b"
                  key={module.id}
                >
                  <p className="flex-1 mb-4 sm:m-0">{module.name}</p>

                  <div className="flex flex-wrap justify-start items-start gap-2 flex-1">
                    {module.permissions
                      .toSorted((a, b) => a.name.localeCompare(b.name))
                      .map((permission) => (
                        <div
                          className="flex items-center gap-1 w-full max-w-32 "
                          key={permission.id}
                        >
                          <Checkbox
                            id={`permission-${permission.id}`}
                            checked={
                              !!checkedPermissions.find(
                                (p) => p == permission.id
                              )
                            }
                            onCheckedChange={(checked) => {
                              if (checked) {
                                if (
                                  checkedPermissions.length + 1 ===
                                  allPermissions.length
                                )
                                  return setAlertDialogAllPermissionsSelect(
                                    true
                                  );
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
                          <label
                            htmlFor={`permission-${permission.id}`}
                            className="max-w-[12rem] truncate"
                          >
                            {permission.title}
                          </label>

                          <Tooltip>
                            <TooltipTrigger type="button">
                              <InfoIcon className="size-4 text-primary" />
                            </TooltipTrigger>
                            <TooltipContent className="z-50">
                              <p className="text-sm font-bold">
                                {permission.title}
                              </p>
                              <p>{permission.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            <small className="text-sm font-medium text-destructive">
              {form.formState.errors?.idPermissions?.message}
            </small>
          </div>

          <div className="sticky bottom-0 bg-background px-8 py-4 pr-0">
            <div className="flex justify-end items-center ">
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
          </div>
        </form>
      </Form>
    </>
  );
};
