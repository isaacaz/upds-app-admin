import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ResetPasswordForm, resetPasswordFormSchema } from "../data/schema";
import { useAuth } from "../hooks/use-auth";
import { AlertCircle, Check } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PasswordInput } from "@/components/custom/password-input";
import { Link } from "react-router-dom";

interface ResetFormProps extends HTMLAttributes<HTMLDivElement> {}

export function FormResetPassword({ className, ...props }: ResetFormProps) {
  const { resetPasswordMutation } = useAuth();

  const form = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: { password: "", confirmPassword: "" },
    mode: "all",
  });

  const onSubmit = async (data: ResetPasswordForm) => {
    await resetPasswordMutation.mutateAsync(data);
  };

  const isLoading = resetPasswordMutation.isPending;

  if (resetPasswordMutation.isSuccess) {
    return (
      <Alert variant="default" className="mt-8">
        <Check className="h-4 w-4" />
        <AlertTitle>Exito</AlertTitle>
        <AlertDescription>{resetPasswordMutation.data}</AlertDescription>

        <Link to="/">
          <Button className="mt-4">Iniciar Sesión</Button>
        </Link>
      </Alert>
    );
  }
  return (
    <div className={cn("grid gap-6 mt-8", className)} {...props}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-4">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <PasswordInput placeholder="********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Confirmar Contraseña</FormLabel>
                  <FormControl>
                    <PasswordInput placeholder="********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {resetPasswordMutation.isError && (
              <Alert variant="destructive" className="mt-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  {resetPasswordMutation.error?.message ||
                    "Ha occurrido un error al enviar el correo de recuperación de contraseña. Por favor, intenta de nuevo."}
                </AlertDescription>
              </Alert>
            )}

            <Button className="mt-2" loading={isLoading}>
              Continuar
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
