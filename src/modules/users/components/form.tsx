import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, ChevronsUpDown } from "lucide-react";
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
import { User, UserWithoutId, userSchema } from "../data/schema";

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
import { useUserCreate } from "../hooks/use-user-create";
import { Input } from "@/components/ui/input";
import { useRoles } from "@/modules/roles/hooks/use-roles";
import { useUserUpdate } from "../hooks/use-user-update";

interface UserFormProps {
  initialData?: User | UserWithoutId | null;
}

export const UserForm: React.FC<UserFormProps> = ({ initialData }) => {
  const navigate = useNavigate();

  const { userCreateMutation } = useUserCreate();
  const { userUpdateMutation } = useUserUpdate();

  const rolesQuery = useRoles();
  const roles = rolesQuery.data ?? [];

  const title = initialData ? "Editar usuario" : "Crear usuario";
  const description = initialData
    ? "Editar una usuario."
    : "Agregar nueva usuario";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData ? initialData : {};

  const form = useForm<User>({
    resolver: zodResolver(
      userSchema.omit(initialData && "id" in initialData ? {} : { id: true })
    ),
    defaultValues,
  });

  const onSubmit = async (data: User) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
    if (initialData) {
      await userUpdateMutation.mutateAsync(data);
    } else {
      const id = await userCreateMutation.mutateAsync(data);
    }

    navigate("/usuarios");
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
                    placeholder="Nombre del usuario"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Correo</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="emai"
                    placeholder="Correo del usuario"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="position"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cargo</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Cargo del usuario"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="idRol"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Rol</FormLabel>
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
                          ? roles?.find((rol) => rol.id === field.value)?.name
                          : "Selecciona un rol "}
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
                          {roles.map((rol) => (
                            <CommandItem
                              value={rol.name}
                              key={rol.id}
                              onSelect={() => {
                                form.setValue("idRol", rol.id || "");
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  rol.id === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {rol.name}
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

          <Button
            //disabled={mutation.isPending}
            className="ml-auto"
            //  type="button"
            //onClick={() => form.handleSubmit(onSubmit)()}
          >
            {action}
          </Button>
        </form>
      </Form>
    </>
  );
};
