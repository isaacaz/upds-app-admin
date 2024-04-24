import { ChatBubbleIcon } from "@radix-ui/react-icons";
import {
  Bell,
  Calendar,
  Home,
  LineChart,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { FaQq } from "react-icons/fa";

export const links = [
  {
    title: "Dashboard",
    to: "/",
    icon: Home,
    label: "9",
  },
  {
    title: "Comunicados",
    to: "/comunicados",
    icon: ShoppingCart,
  },
  {
    title: "Calendario Académico",
    to: "/calendario-academico",
    icon: Calendar,
  },
  {
    title: "Chat",
    to: "/chat",
    icon: ChatBubbleIcon,
  },
  {
    title: "Notificaciones",
    to: "/notificaciones",
    icon: Bell,
  },
  {
    title: "Preguntas Frecuentes",
    to: "/faq",
    icon: FaQq,
  },

  {
    title: "Usuarios",
    to: "/usuarios",
    icon: FaQq,
  },

  {
    title: "Roles",
    to: "/roles",
    icon: FaQq,
  },
  {
    title: "Permisos",
    to: "/permisos",
    icon: FaQq,
  },
  {
    title: "Permisos Modulos",
    to: "/permisos-modulos",
    icon: FaQq,
  },
];
