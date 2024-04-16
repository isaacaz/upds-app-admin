import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import { Layout } from "../layout/admin";
import Login from "../pages/auth/Login";
import ChatId from "../pages/chat/chatId";
import MailPage from "@/pages/layout-test/pages";
import LayoutAdmin from "@/modules/shared/layout/admin";
import HomeChat from "@/modules/chat/pages";
import ChatDetail from "@/modules/chat/pages/[id]";
import DashboardPage from "@/modules/dashboard/pages";

const Home = lazy(() => import("../pages/dashboard"));

const Faq = lazy(() => import("../pages/faq"));
const FaqForm = lazy(() => import("../pages/faq/form"));

const Announcements = lazy(() => import("../pages/announcements"));
const AcademicCalendar = lazy(() => import("../pages/academic-calendar"));

const Chat = lazy(() => import("../pages/chat"));

const Notifications = lazy(() => import("../pages/notifications"));

const rutasProtegidas: RouteObject[] = [
  {
    path: "/",
    element: <LayoutAdmin />,
    children: [
      {
        path: "",
        element: <DashboardPage />,
      },
      {
        path: "comunicados",
        element: <Announcements />,
      },
      {
        path: "chat",
        element: <HomeChat />,
        children: [
          {
            path: ":id",
            element: <ChatDetail />,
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
        element: <Notifications />,
      },
    ],
  },
  /*   {
    path: "test",
    element: <LayoutAdmin />,
  }, */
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
