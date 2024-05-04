import "react-quill/dist/quill.core.css";
import "react-quill/dist/quill.bubble.css";
import "react-quill/dist/quill.snow.css";
import "./global.css";
import "./styles/main.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
/* import "./index.css"; */
/* import "./styles/layout/layout.scss"; */
/* import "primereact/resources/themes/tailwind-light/theme.css"; */
/* import "primereact/resources/primereact.min.css"; */

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "./components/custom/theme/theme-provider";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <>
    <ThemeProvider defaultTheme="dark" storageKey="theme">
      <QueryClientProvider client={queryClient}>
        <App />

        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-left"
        />
      </QueryClientProvider>
    </ThemeProvider>
  </>
);
