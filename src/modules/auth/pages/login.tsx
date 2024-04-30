import Copyrigth from "@/modules/shared/components/copyrigth";
import { FormLoginAuth } from "../components/form-login.-auth";
import { BASE_URL } from "@/lib/constants";

export default function SignInPage() {
  return (
    <>
      <div className="container relative grid h-svh flex-col items-center justify-center md:max-w-none md:grid-cols-2 md:px-0">
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r md:flex">
          <div className="bg-primary dark:bg-primary-950 absolute inset-0" />
          <div className="relative z-20 flex items-center text-lg font-medium">
            Universidad Privada Domingo Savio
          </div>

          <img
            src={`${BASE_URL}/img/logo-dark.png`}
            className="relative m-auto"
            width={301}
            height={60}
            alt="Logo Upds"
          />
        </div>

        <div className="absolute bottom-4 left-4 z-20 mt-auto">
          <p className="text-xs text-black md:text-white">
            <Copyrigth />
          </p>
        </div>

        <div className="md:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-2 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-left">
              <h1 className="text-2xl font-semibold tracking-tight">
                Inicio de sesión
              </h1>
              <p className="text-sm text-muted-foreground">
                Ingresa tu correo electrónico y contraseña para iniciar sesión
                en tu cuenta
              </p>
            </div>

            <FormLoginAuth />
            {/*    <p className='px-8 text-center text-sm text-muted-foreground'>
              Al hacer clic en iniciar sesión, aceptas nuestros{' '}
              <a
                href='/terms'
                className='underline underline-offset-4 hover:text-primary'
              >
                Términos de servicio
              </a>{' '}
              y nuestra{' '}
              <a
                href='/privacy'
                className='underline underline-offset-4 hover:text-primary'
              >
                Política de privacidad
              </a>
              .
            </p> */}
          </div>
        </div>
      </div>
    </>
  );
}
