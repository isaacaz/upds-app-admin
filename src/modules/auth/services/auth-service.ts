import { getDoc, doc } from "firebase/firestore";
import {
  signInWithEmailAndPassword,
  updatePassword,
  sendPasswordResetEmail,
  confirmPasswordReset,
} from "firebase/auth";
import permissionsService from "@/modules/permissions/services/permissions-service";
import {
  LoginForm,
  LoginResponse,
  User,
  UserAuth,
} from "@/modules/auth/data/schema";
import roleService from "@/modules/roles/services/role-service";
import { FirebaseAuth, FirebaseDB } from "@/firebase";

export const signIn = async (data: LoginForm): Promise<LoginResponse> => {
  const { email, password } = data;

  const response = await signInWithEmailAndPassword(
    FirebaseAuth,
    email,
    password
  );

  const { uid } = response.user;

  const user = await getProfileByIdUser(uid);
  return {
    status: true,
    user,
  };
};

const getProfileByIdUser = async (id: string) => {
  const dataRef = doc(FirebaseDB, "USERS", id);

  const docSnap = await getDoc(dataRef);

  if (!docSnap.exists()) throw new Error("No such document!");

  const user = docSnap.data() as User;

  const rol = await roleService.getById(user.idRol);

  if (!rol) {
    const error = new Error("No se encontró un rol");
    //@ts-expect-error code is not in the Error type
    error.code = "role/not-found";

    throw error;
  }

  const permissions = await permissionsService.getByArrayIds(rol.idPermissions);

  const can: { [key: string]: string[] } = {};

  permissions.forEach((permission) => {
    const moduleName = permission?.permissionModule?.name ?? "UNKNOWN";

    if (!can[moduleName]) {
      can[moduleName] = [];
    }

    can[moduleName].push(permission.type);
  });

  return {
    ...user,
    profile: {
      idRol: rol.id,
      rol: {
        ...rol,
      },
    },
    can,
  } as UserAuth;
};

const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(FirebaseAuth, email);

  return "Se ha enviado un correo para restablecer tu contraseña correctamente!";
};

const changePassword = async (newPassword: string) => {
  const user = FirebaseAuth.currentUser;

  if (user) {
    await updatePassword(user, newPassword);
  } else {
    throw new Error("No user currently signed in.");
  }
};

const changePasswordReset = async (newPassword: string) => {
  const params = new URLSearchParams(window.location.search);
  const oobCode = params.get("oobCode");

  if (!oobCode) {
    throw new Error("No oobCode provided.");
  }

  await confirmPasswordReset(FirebaseAuth, oobCode, newPassword);

  return "Se ha cambiado la contraseña correctamente!";
};

const signOut = async () => {
  return await FirebaseAuth.signOut();
};

export default {
  signIn,
  getProfileByIdUser,
  signOut,
  resetPassword,
  changePassword,
  changePasswordReset,
};
