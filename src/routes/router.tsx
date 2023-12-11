import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import { Layout } from "../layout/admin";

import Login from "../pages/auth/Login";
const Home = lazy(() => import("../pages/dashboard/page"));
//const Noticia = lazy(() => import("../pages/noticia/page"))import Perfil from './pages/Perfil'
import Noticia from "../pages/Noticia";
import Evento from "../pages/Evento";
import Banner from "../pages/Banner";
import Notificaciones from "../pages/Notificaciones";
import Chat from "../pages/Chat";
import CalendarioAcademico from "../pages/calendario-academico";
import Faq from "../pages/faq";
import FaqForm from "../pages/faq/form";
import Announcements from "../pages/announcements";
import AcademicCalendar from "../pages/academic-calendar";

import NewChat from "../pages/chat/index";
import ChatId from "../pages/chat/chatId";

const rutasProtegidas: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "comunicados",
        element: <Announcements />,
      },
      {
        path: "evento",
        element: <Evento />,
      },
      {
        path: "banner",
        element: <Banner />,
      },
      {
        path: "chat",
        element: <NewChat />,
        children: [
          {
            path: ":id",
            element: <ChatId />,
          },
        ],
      },
      {
        path: "calendario-academico",
        element: <AcademicCalendar />,
      },
      {
        path: "faq",
        children: [
          {
            path: "",
            element: <Faq />,
          },
          {
            path: "create",
            element: <FaqForm />,
          },
          {
            path: "edit/:id",
            element: <FaqForm />,
          },
        ],
      },
      /*   {
          path: "updsResponde",
          element: <UpdsResponde />
        }, */
      {
        path: "notificaciones",
        element: <Notificaciones />,
      },
    ],
  },
  {
    path: "/*",
    element: <Navigate to="" />,
  },
];

const rutasAuth = [
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/*",
    element: <Navigate to="" />,
  },
];

const router = (estaLogeado: boolean) => [
  {
    path: "",
    children: estaLogeado ? rutasProtegidas : rutasAuth,
  },
];

export default router;
