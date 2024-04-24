import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CalendarIcon, Check, ChevronsUpDown, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { Permission, permissionSchema } from "../data/schema";

import { useNavigate } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { usePermissionCreate } from "../hooks/use-permission-create";
import { Input } from "@/components/ui/input";
import { codes, types } from "../data/data";
import { usePermissionsModule } from "@/modules/permission-modules/hooks/use-permissions-module";

interface PermissionFormProps {
  initialData?: Permission | null;
}

export const PermissionForm: React.FC<PermissionFormProps> = ({
  initialData,
}) => {
  const navigate = useNavigate();

  const { permissionCreateMutation } = usePermissionCreate();

  const [open, setOpen] = useState(false);

  const title = initialData ? "Editar permiso" : "Crear permiso";
  const description = initialData
    ? "Editar una permiso."
    : "Agregar nueva permiso";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData ? initialData : {};

  const permissionModulesQuery = usePermissionsModule();

  const permissionModules = permissionModulesQuery.data ?? [];
  console.log("🚀 ~ permissionModules:", permissionModules);

  const form = useForm<Permission>({
    resolver: zodResolver(permissionSchema),
    defaultValues,
  });

  console.log(form.formState.errors);

  const onSubmit = async (data: Permission) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    if (initialData) {
      // Lógica para editar una oferta de curso
    } else {
      await permissionCreateMutation.mutateAsync(data);
    }
    //navigate('/registro-de-materia') // Cambia a la ruta apropiada
  };

  useEffect(() => {
    const type = form.watch("type") ?? "";
    const idPermissionModule = form.watch("idPermissionModule") ?? "";

    const permission = permissionModules.find(
      (module) => module.id === idPermissionModule
    );

    if (permission) {
      const newCode = `${type}_${permission?.name?.toUpperCase()}` ?? "";

      form.setValue("name", newCode);
    }
  }, [form.watch("type"), form.watch("idPermissionModule")]);

  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
        {initialData && (
          <Button
            disabled={permissionCreateMutation.isPending}
            variant="destructive"
            size="sm"
            onClick={() => setOpen(true)}
          >
            <Trash className="h-4 w-4" />
          </Button>
        )}
      </div>
      <Separator />

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-8"
        >
          <FormField
            control={form.control}
            name="idPermissionModule"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Modulo</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          " justify-between",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? permissionModules?.find(
                              (module) => module.id === field.value
                            )?.name
                          : "Selecciona un modulo "}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Buscar..." />
                      <CommandEmpty>No hay resultados</CommandEmpty>
                      <CommandList>
                        <CommandGroup>
                          {permissionModules.map((module) => (
                            <CommandItem
                              value={module.id}
                              key={module.id}
                              onSelect={() => {
                                form.setValue(
                                  "idPermissionModule",
                                  module.id || ""
                                );
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  module.id === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {module.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Titulo</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Nombre del permiso"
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
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Descripcion del permiso"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Tipo</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          " justify-between",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? types?.find((type) => type.value === field.value)
                              ?.label
                          : "Selecciona un tipo "}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Buscar..." />
                      <CommandEmpty>No hay resultados</CommandEmpty>
                      <CommandList>
                        <CommandGroup>
                          {types.map((types) => (
                            <CommandItem
                              value={types.value}
                              key={types.value}
                              onSelect={() => {
                                form.setValue("type", types.value || "");
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  types.value === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {types.label}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>

                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-2 flex flex-col">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Code
            </label>
            <Button
              variant="outline"
              role="combobox"
              disabled
              className={cn(" justify-between")}
            >
              {form.watch("name")}
            </Button>
          </div>

          <Button
            //   disabled={permissionCreateMutation.isPending}
            className="ml-auto"
            type="button"
            onClick={() => form.handleSubmit(onSubmit)()}
          >
            {action}
          </Button>
        </form>
      </Form>
    </>
  );
};
