import { toast } from "react-hot-toast";
import authService from "../services/auth-service";
import { useAuthStore } from "../store/use-auth-store";
import { useMutation } from "@tanstack/react-query";
import {
  ForgotPasswordForm,
  LoginForm,
  ResetPasswordForm,
} from "../data/schema";
import { getError } from "@/modules/shared/lib/get-error";

export const useAuth = () => {
  const authStore = useAuthStore();

  const { signIn, signOut, setStatus } = authStore;

  const signInMutation = useMutation({
    mutationFn: async (data: LoginForm) => {
      const response = await authService.signIn(data);

      signIn(response.user);

      toast.success("Sesión iniciada con éxito");

      return response;
    },
    onSuccess: () => {
      setStatus("authenticated");
    },
    onError: (e: any) => {
      toast.error(getError(e)?.msg ?? "Error al iniciar sesión");

      setStatus("no-authenticated");
      throw e;
    },
  });

  const onLogin = async (data: any) => {
    if (data.recordarUsuario) {
      localStorage.setItem("usuario", data.email);
    } else {
      localStorage.removeItem("usuario");
    }

    const response = await toast.promise(authService.signIn(data), {
      loading: "Autenticando",
      success: "Has iniciado sesion correctamente!",
      error: (e) => {
        return e.message;
      },
    });

    signIn(response.user);
  };

  const onRefresh = async (data: any) => {
    try {
      if (!data.email) return;

      const { uid } = data;

      const response = await authService.getProfileByIdUser(uid);

      signIn(response);
    } catch (e: any) {
      onLogout();
    }
  };

  const onLogout = async () => {
    signOut();
    await authService.signOut();
  };

  const forgotPasswordMutation = useMutation({
    mutationFn: async ({ email }: ForgotPasswordForm) => {
      const response = await authService.resetPassword(email);
      toast.success(
        "Se ha enviado un correo para restablecer tu contraseña correctamente!"
      );
      return response;
    },
    onError: (e: any) => {
      toast.error(
        getError(e)?.msg ??
          "Error al enviar correo de restablecimiento de contraseña"
      );
      throw e;
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async (data: ResetPasswordForm) => {
      const response = await authService.changePasswordReset(data.password);
      toast.success(response);
      return response;
    },
    onError: (e: any) => {
      toast.error(
        getError(e)?.msg ??
          "Error al actualizar la contraseña, por favor intenta de nuevo."
      );
      throw e;
    },
  });

  return {
    ...authStore,
    onLogin,
    onRefresh,
    onLogout,
    forgotPasswordMutation,
    resetPasswordMutation,
    signInMutation,
  };
};
