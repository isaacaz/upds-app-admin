import { permissionSchema } from "@/modules/permissions/data/schema";
import { z } from "zod";

export const permissionModuleSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string(),
  state: z.boolean().default(true),
  permissions: z.array(permissionSchema).default([]),
});

export type PermissionModule = z.infer<typeof permissionModuleSchema>;
