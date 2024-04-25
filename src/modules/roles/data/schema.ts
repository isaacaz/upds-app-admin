import z from "zod";

export const roleSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  state: z.boolean(),
  idPermissions: z.array(z.string()).min(1, "Seleccione al menos un permiso"),
});

export type Role = z.infer<typeof roleSchema>;
