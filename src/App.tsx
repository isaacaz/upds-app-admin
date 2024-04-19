import { useEffect } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { onAuthStateChanged } from "firebase/auth";
import { PrimeReactProvider } from "primereact/api";
import { useAuth } from "./hooks/useAuth";
import router from "./routes/router";
import { FirebaseAuth } from "./firebase/config";
import { LayoutProvider } from "./layout/admin";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "./components/custom/theme/theme-provider";

const queryClient = new QueryClient();

const App = () => {
  const { status, onRefresh, onLogout } = useAuth();

  useEffect(() => {
    onAuthStateChanged(FirebaseAuth, async (user) => {
      //console.log(user);
      if (!user) return onLogout();
      onRefresh(user);
    });
  }, []);

  if (status === "pendiente") return <h1>Cargando...</h1>;

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <PrimeReactProvider
          value={{
            ripple: true,
            pt: {
              datatable: {
                header: {
                  className: "bg-background dark:border-none",
                },
                root: {
                  className: "!text-white bg-green",
                },
                table: {
                  className: "bg-background text-foreground", // IMPORNTATE
                },
                thead: {
                  className: "bg-background",
                },
                row: {
                  root: {
                    className: "bg-inherit rowwwww",
                  },
                },
                column: {
                  headerCell(options) {
                    return {
                      className: options?.props?.frozen
                        ? "bg-background text-inherit"
                        : "bg-inherit text-inherit",
                    };
                  },
                  bodyCell(options) {
                    return {
                      className: options?.props?.frozen
                        ? "bg-background text-inherit"
                        : "bg-inherit text-inherit",
                    };
                  },
                },
                bodyRow: {
                  className: "bg-inherit text-inherit",
                },
                paginator: {
                  root: {
                    className: "bg-background text-foreground ", // IMPORTANT
                  },
                  current: {
                    className: "text-inherit",
                  },
                  pageButton: {
                    className: "bg-background", // IMP
                  },
                  pages: {
                    className: "bg-red-400", // IMP
                  },
                  JTPInput: {
                    input: {
                      root: {
                        className: "bg-red-400",
                      },
                    },
                  },
                },
              },
              inputtextarea: {
                root: {
                  className: "bg-background",
                },
              },
              inputtext: {
                root: {
                  className: "bg-background",
                },
              },
              dropdown: {
                root: {
                  className: "bg-background",
                },
                item: {
                  className: "bg-background",
                },
              },
            },
          }}
        >
          {/*    <LayoutProvider> */}
          <RouterProvider
            router={createBrowserRouter(router(status === "autenticado"), {
              basename: "/upds-app",
            })}
          />

          <Toaster />
          {/*  </LayoutProvider> */}
        </PrimeReactProvider>

        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-left"
        />
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
