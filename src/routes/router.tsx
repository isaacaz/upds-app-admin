import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import { Layout } from "../layout/admin";
import Login from "../pages/auth/Login";

const Home = lazy(() => import("../pages/dashboard"));

const Faq = lazy(() => import("../pages/faq"));
const FaqForm = lazy(() => import("../pages/faq/form"));

const Announcements = lazy(() => import("../pages/announcements"));
const AcademicCalendar = lazy(() => import("../pages/academic-calendar"));

const Chat = lazy(() => import("../pages/chat"));
const ChatId = lazy(() => import("../pages/chat/chatId"));

const Notifications = lazy(() => import("../pages/notifications"));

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
        path: "chat",
        element: <Chat />,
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
        element: <Notifications />,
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
