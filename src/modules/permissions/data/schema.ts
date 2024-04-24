import { z } from "zod";

const permissionModuleSchemaAux = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string(),
  state: z.boolean(),
});

export const permissionSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string(),
  title: z.string(),
  /*  entity: z.string(), */
  type: z.string(),
  idPermissionModule: z.string(),
  permissionModule: permissionModuleSchemaAux.optional(),
});

export type Permission = z.infer<typeof permissionSchema>;
