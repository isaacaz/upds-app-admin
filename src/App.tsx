import { Suspense, useEffect, useMemo } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { onAuthStateChanged } from "firebase/auth";
import { PrimeReactProvider } from "primereact/api";

import router from "./routes/router";
import { FirebaseAuth } from "./firebase/config";

import { AbilityContext } from "./modules/ability/ability-context";
import { getAbility } from "./modules/ability/ability";
import { useAuth } from "./modules/auth/hooks/use-auth";
import { Loader } from "./modules/shared/components/loader";
import { TooltipProvider } from "@/components/ui/tooltip";

const App = () => {
  const { status, onRefresh, onLogout, user } = useAuth();

  const ability = useMemo(
    () => (status === "authenticated" ? getAbility(user?.can) : null),
    [user?.can, status]
  );

  useEffect(() => {
    onAuthStateChanged(FirebaseAuth, async (user) => {
      if (!user) return onLogout();
      onRefresh(user);
    });
  }, []);

  if (status === "pending") return <Loader />;

  return (
    <AbilityContext.Provider value={ability}>
      <TooltipProvider delayDuration={0}>
        <Suspense fallback={<Loader />}>
          <PrimeReactProvider
            value={{
              ripple: true,
              pt: {
                datatable: {
                  header: {
                    className: "bg-background dark:border-none text-foreground",
                  },
                  root: {
                    className: "!text-white bg-green text-foreground",
                  },
                  table: {
                    className: "bg-background text-foreground", // IMPORNTATE
                  },
                  thead: {
                    className: "bg-background text-foreground",
                  },
                  row: {
                    root: {
                      className: "bg-inherit text-foreground",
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
                    className: "bg-background text-foreground",
                  },
                },
                inputtext: {
                  root: {
                    className: "bg-background text-foreground",
                  },
                },
                dropdown: {
                  root: {
                    className: "bg-background  text-foreground",
                  },
                  item: {
                    className: "bg-background text-foreground",
                  },
                  input: {
                    className: " text-foreground",
                  },
                },
                multiselect: {
                  root: {
                    className: "bg-background  text-foreground",
                  },
                  header: {
                    className: "bg-background  text-foreground",
                  },
                  item: {
                    className: "bg-background text-foreground",
                  },
                },
                dialog: {
                  header: {
                    className: "bg-background text-foreground",
                  },
                  content: {
                    className: "bg-background text-foreground",
                  },
                },
              },
            }}
          >
            {/*    <LayoutProvider> */}

            <RouterProvider
              router={createBrowserRouter(router(status === "authenticated"), {
                basename: import.meta.env.BASE_URL,
              })}
            />

            <Toaster />
            {/*  </LayoutProvider> */}
          </PrimeReactProvider>
        </Suspense>
      </TooltipProvider>
    </AbilityContext.Provider>
  );
};

export default App;
