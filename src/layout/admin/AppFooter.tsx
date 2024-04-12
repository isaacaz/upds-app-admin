import { useContext } from "react";
import { LayoutContext } from "./";

const AppFooter = () => {
  // CONFIGURACION DE TEMA OSCURO PARA IMAGEN
  const { layoutConfig } = useContext(LayoutContext);

  return (
    <div className="layout-footer">
      <img
        src={`/upds-app/img/logo-${layoutConfig.theme}.png`}
        alt="Logo"
        height="20"
        width={25}
        className="mr-2"
      />
      <span className="font-medium ml-2">SISTEMAS</span>
    </div>
  );
};

export default AppFooter;
