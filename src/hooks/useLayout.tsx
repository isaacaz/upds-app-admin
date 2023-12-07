import { useContext } from "react";
import { LayoutContext } from "../layout/admin";

export const useLayout = () => {
  return useContext(LayoutContext);
};
