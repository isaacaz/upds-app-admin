import { getDoc, doc } from "firebase/firestore";
import { signInWithEmailAndPassword } from "firebase/auth";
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
      idRol: "123",
      rol: {
        ...rol,
      },
    },
    can,
  } as UserAuth;
};
export const signOut = async () => {
  return await FirebaseAuth.signOut();
};

export default {
  signIn,
  getProfileByIdUser,
  signOut,
};
