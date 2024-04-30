import { Card } from "@/components/ui/card";
import { FormForgotPassword } from "../components/form-forgot-password";
import { BASE_URL } from "@/lib/constants";

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="container grid h-svh flex-col items-center justify-center bg-background lg:max-w-none lg:px-0">
        <div className="mx-auto flex w-full flex-col justify-center space-y-2 sm:w-[580px] lg:p-8">
          <div className="mb-4 flex items-center justify-center gap-4">
            <img
              src={`${BASE_URL}/img/logo-dark.png`}
              className="relative size-7 hidden dark:block"
              alt="Logo Upds"
            />

            <img
              src={`${BASE_URL}/img/logo-light.png`}
              className="relative size-7 dark:hidden"
              alt="Logo Upds"
            />

            <h1 className="text-xl font-medium">Upds App</h1>
          </div>
          <Card className="p-6">
            <div className="mb-2 flex flex-col space-y-2 text-left">
              <h1 className="text-md font-semibold tracking-tight">
                ¿Olvidaste tu contraseña?
              </h1>
              <p className="text-sm text-muted-foreground">
                Ingresa tu correo electrónico y te enviaremos un enlace para
                restablecer tu contraseña.
              </p>
            </div>

            <FormForgotPassword />
          </Card>
        </div>
      </div>
    </>
  );
}
