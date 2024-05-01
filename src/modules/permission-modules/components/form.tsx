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
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { PermissionModule, permissionModuleSchema } from "../data/schema";
import { usePermissionModuleCreate } from "../hooks/use-permission-module-create";

interface PermissionFormProps {
  initialData?: PermissionModule | null;
}

export const PermissionForm: React.FC<PermissionFormProps> = ({
  initialData,
}) => {
  const navigate = useNavigate();

  const { permissionModuleCreateMutation } = usePermissionModuleCreate();

  const [open, setOpen] = useState(false);

  const title = initialData ? "Editar modulo permiso" : "Crear modulo permiso";
  const description = initialData
    ? "Editar una modulo permiso."
    : "Agregar nueva modulo permiso";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData
    ? initialData
    : {
        name: "",
      };

  const form = useForm<PermissionModule>({
    resolver: zodResolver(permissionModuleSchema),
    defaultValues,
  });

  console.log(form.formState.errors);

  const onSubmit = async (data: PermissionModule) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    if (initialData) {
      // Lógica para editar una oferta de curso
    } else {
      await permissionModuleCreateMutation.mutateAsync(data);
    }
    navigate("/permisos-modulos"); // Cambia a la ruta apropiada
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
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    onChange={(e) =>
                      field.onChange(e.target.value.toUpperCase())
                    }
                    placeholder="Nombre del modulo Ej. USUARIO"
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
                    placeholder="Descripcion del modulo Ej. Administracion de usuarios"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            disabled={permissionModuleCreateMutation.isPending}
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
