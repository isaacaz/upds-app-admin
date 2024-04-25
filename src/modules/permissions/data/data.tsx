import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CheckCircledIcon,
  CircleIcon,
  CrossCircledIcon,
  QuestionMarkCircledIcon,
  StopwatchIcon,
} from "@radix-ui/react-icons";

export const labels = [
  {
    value: "bug",
    label: "Bug",
  },
  {
    value: "feature",
    label: "Feature",
  },
  {
    value: "documentation",
    label: "Documentation",
  },
];

export const statuses = [
  {
    value: "backlog",
    label: "Backlog",
    icon: QuestionMarkCircledIcon,
  },
  {
    value: "todo",
    label: "Todo",
    icon: CircleIcon,
  },
  {
    value: "in progress",
    label: "In Progress",
    icon: StopwatchIcon,
  },
  {
    value: "done",
    label: "Done",
    icon: CheckCircledIcon,
  },
  {
    value: "canceled",
    label: "Canceled",
    icon: CrossCircledIcon,
  },
];

export const priorities = [
  {
    label: "Low",
    value: "low",
    icon: ArrowDownIcon,
  },
  {
    label: "Medium",
    value: "medium",
    icon: ArrowRightIcon,
  },
  {
    label: "High",
    value: "high",
    icon: ArrowUpIcon,
  },
];

/*  */

export const entities = [
  {
    value: "ANNOUNCEMENTS",
    label: "Anuncios",
    icon: QuestionMarkCircledIcon,
  },
  {
    value: "CHAT",
    label: "Chat",
    icon: CircleIcon,
  },
  {
    value: "NOTIFICATIONS",
    label: "Notificaciones",
    icon: StopwatchIcon,
  },
  {
    value: "CALENDAR",
    label: "Calendario",
    icon: StopwatchIcon,
  },
  {
    value: "DASHBOARD",
    label: "Dashboard",
    icon: StopwatchIcon,
  },
  {
    value: "USERS",
    label: "Usuarios",
    icon: StopwatchIcon,
  },
  {
    value: "ROLES",
    label: "Roles",
    icon: StopwatchIcon,
  },
  {
    value: "PERMISSIONS",
    label: "Permisos",
    icon: StopwatchIcon,
  },
];

export const types = [
  {
    value: "LISTAR",
    label: "Listar",
    icon: StopwatchIcon,
  },
  {
    value: "CREAR",
    label: "Crear",
    icon: StopwatchIcon,
  },
  {
    value: "ACTUALIZAR",
    label: "Actualizar",
    icon: StopwatchIcon,
  },
  {
    value: "ELIMINAR",
    label: "Eliminar",
    icon: StopwatchIcon,
  },
  {
    value: "RESPONDER",
    label: "Responder",
    icon: StopwatchIcon,
  },
  {
    value: "DESACTIVAR",
    label: "Desactivar",
    icon: StopwatchIcon,
  },
  {
    value: "REENVIAR",
    label: "Reenviar",
    icon: StopwatchIcon,
  },
];

export const codes = entities.flatMap((entity) =>
  types.map((type) => ({
    value: `${type.value.toUpperCase()}_${entity.value.toUpperCase()}`,
    label: `${type.value.toUpperCase()}_${entity.value.toUpperCase()}`,
    icon: entity.icon,
  }))
);
