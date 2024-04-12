import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./global.css";
/* import "./index.css"; */
/* import "./styles/layout/layout.scss"; */
/* import "primereact/resources/themes/tailwind-light/theme.css"; */
/* import "primereact/resources/primereact.min.css"; */
import "./styles/main.css";
import "react-quill/dist/quill.core.css";
import "react-quill/dist/quill.bubble.css";
import "react-quill/dist/quill.snow.css";

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
