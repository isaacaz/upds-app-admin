import { BiCalendar, BiChat, BiHomeAlt } from "react-icons/bi";
import { AiOutlineInfoCircle, AiOutlineUnorderedList } from "react-icons/ai";
import { IoNotifications } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { AppMenuItem } from "../types/layout/layout";

export const menu: AppMenuItem[] = [
  {
    label: "Inicio",
    items: [{ label: "Dashboard", icon: <BiHomeAlt />, to: "/" }],
  },
  {
    label: "Admin",
    items: [
      { label: "Noticia", icon: <AiOutlineUnorderedList />, to: "/noticia" },
      {
        label: "Calendario Académico",
        icon: <BiCalendar />,
        to: "/calendario-academico",
      },
      /*             { label: "Evento", icon: <AiOutlineUnorderedList />, to: '/evento' }, */
      { label: "Banner", icon: <AiOutlineUnorderedList />, to: "/banner" },
      /*        { label: "UpdsResponde", icon: <AiOutlineUnorderedList />, to: '/updsresponde' }, */
      { label: "Chat UPDS", icon: <BiChat />, to: "/chat" },
      {
        label: "Notificaciones ",
        icon: <IoNotifications />,
        to: "/notificaciones",
      },
      {
        label: "Preguntas Frecuentes ",
        icon: <AiOutlineInfoCircle />,
        to: "/faq",
      },
    ],
  },
  {
    label: "Administracion",
    superadmin: true,
    items: [
      {
        label: "Usuarios",
        icon: <FiUsers />,
        to: "/home/usuarios",
      },
    ],
  },
];

export default menu;
