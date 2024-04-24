import { firebaseError } from "@/firebase/errors";

const defaultMessage =
  "Error inesperado, por favor intenta de nuevo. Si el problema persiste contacta al soporte técnico.";

export const getError = (error: any) => {
  if (!error) return null;

  if (!error?.code) return { code: "unknown", msg: defaultMessage };

  const code = error.code;

  const msg = firebaseError[code] ?? defaultMessage;
  console.log("XD", {
    code,
    msg,
  });
  return {
    code,
    msg,
  };
};
