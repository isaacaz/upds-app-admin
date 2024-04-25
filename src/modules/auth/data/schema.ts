import { PermissionModule } from "@/modules/permission-modules/data/schema";
import { Role } from "@/modules/roles/data/schema";
import z from "zod";

export type User = {
  id: string;
  name: string;
  email: string;
  idRol: string;
  rol: Role;
};

export type UserAuth = {
  id: string;
  name: string;
  email: string;
  profile: {
    idRol: string;
    rol: Role;
  };
  can: {
    [key: string]: string[];
  };
};

export type LoginResponse = {
  status: boolean;
  user: UserAuth;
};

export const loginFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  rememberEmail: z.boolean().default(false),
});

export type LoginForm = z.infer<typeof loginFormSchema>;
