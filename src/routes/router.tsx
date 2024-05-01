import EditUserPage from "@/modules/users/pages/edit";
import TestingPage from "@/pages/testing/pages";
import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";

/* import HomeChat from "@/modules/chat/pages";
import ChatDetail from "@/modules/chat/pages/[id]";
import DashboardPage from "@/modules/dashboard/pages";
import RolesPage from "@/modules/roles/pages";
import PermissionsPage from "@/modules/permissions/pages";
import NewPermissionPage from "@/modules/permissions/pages/new";
import PermissionModulesPage from "@/modules/permission-modules/pages";
import NewPermissionModulePage from "@/modules/permission-modules/pages/new";
import UsersPage from "@/modules/users/pages";
import NewUserPage from "@/modules/users/pages/new";
import SignInPage from "@/modules/auth/pages/login";

const Home = lazy(() => import("../pages/dashboard"));

const Faq = lazy(() => import("../pages/faq"));
const FaqForm = lazy(() => import("../pages/faq/form"));

const Announcements = lazy(() => import("../pages/announcements"));
const AcademicCalendar = lazy(() => import("../pages/academic-calendar"));

const Chat = lazy(() => import("../pages/chat"));

const Notifications = lazy(() => import("../pages/notifications")); */

// IMPORTAR ASI
const LayoutAdmin = lazy(() => import("@/modules/shared/layout/admin"));
const DashboardPage = lazy(() => import("@/modules/dashboard/pages"));
const AnnouncementsPage = lazy(() => import("../pages/announcements"));
const ChatPage = lazy(() => import("@/modules/chat/pages"));
const ChatIdPage = lazy(() => import("@/modules/chat/pages/[id]"));
const AcademicCalendarPage = lazy(() => import("../pages/academic-calendar"));
const RolesPage = lazy(() => import("@/modules/roles/pages"));
const PermissionModulesPage = lazy(
  () => import("@/modules/permission-modules/pages")
);
const NewPermissionModulePage = lazy(
  () => import("@/modules/permission-modules/pages/new")
);
const PermissionsPage = lazy(() => import("@/modules/permissions/pages"));
const NewPermissionPage = lazy(() => import("@/modules/permissions/pages/new"));
const UsersPage = lazy(() => import("@/modules/users/pages"));
const NewUserPage = lazy(() => import("@/modules/users/pages/new"));
const FAQPage = lazy(() => import("../pages/faq"));
const FAQFormPage = lazy(() => import("../pages/faq/form"));
const NotificationsPage = lazy(() => import("../pages/notifications"));
const LoginPage = lazy(() => import("@/modules/auth/pages/login"));
const ForgotPasswordPage = lazy(
  () => import("@/modules/auth/pages/forgot-password")
);
const ResetPasswordPage = lazy(
  () => import("@/modules/auth/pages/reset-password")
);

const rutasProtegidas: RouteObject[] = [
  {
    path: "/",
    // ---------------- REMPLAZAR ESTO
    // lazy: async() => ({
    //   Component: (await import("@/modules/shared/layout/admin")).default,
    // }),
    // ---------------------

    // POR ESTE NUEVO USANDO LAZY
    element: <LayoutAdmin />,
    children: [
      {
        path: "",
        element: <DashboardPage />,
      },
      {
        path: "comunicados",
        element: <AnnouncementsPage />,
      },
      {
        path: "chat",
        element: <ChatPage />,
        children: [
          {
            path: ":id",
            element: <ChatIdPage />,
          },
        ],
      },
      {
        path: "calendario-academico",
        element: <AcademicCalendarPage />,
      },
      {
        path: "roles",
        element: <RolesPage />,
      },
      {
        path: "permisos-modulos",
        children: [
          {
            path: "",
            element: <PermissionModulesPage />,
          },
          {
            path: "new",
            element: <NewPermissionModulePage />,
          },
        ],
      },
      {
        path: "permisos",
        children: [
          {
            path: "",
            element: <PermissionsPage />,
          },
          {
            path: "new",
            element: <NewPermissionPage />,
          },
        ],
      },
      {
        path: "usuarios",
        children: [
          {
            path: "",
            element: <UsersPage />,
          },
          {
            path: "new",
            element: <NewUserPage />,
          },
          {
            path: "edit/:id",
            element: <EditUserPage />,
          },
        ],
      },
      {
        path: "faq",
        children: [
          {
            path: "",
            element: <FAQPage />,
          },
          {
            path: "create",
            element: <FAQFormPage />,
          },
          {
            path: "edit/:id",
            element: <DashboardPage />,
          },
        ],
      },
      {
        path: "notificaciones",
        element: <NotificationsPage />,
      },
      /*  */
      {
        path: "testing",
        element: <TestingPage />,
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
    element: <LoginPage />,
  },
  {
    path: "/olvidaste-contrasena",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/restablecer-contrasena",
    element: <ResetPasswordPage />,
  },
  {
    path: "testing",
    element: <TestingPage />,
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
