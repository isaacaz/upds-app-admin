import { Toaster } from "react-hot-toast";
import { useTheme } from "./custom/theme/theme-provider";
import React from "react";

export const Toast = () => {
  const { theme } = useTheme();

  const toastDark = {
    borderRadius: "10px",
    background: "#071426",
    color: "#fff",
    border: "1px solid #14396d",
  };

  return <Toaster toastOptions={{ style: theme == "dark" ? toastDark : {} }} />;
};
