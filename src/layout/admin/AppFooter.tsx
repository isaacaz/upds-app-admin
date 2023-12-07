import { useContext } from "react";
import { LayoutContext } from "./";

const AppFooter = () => {
  // CONFIGURACION DE TEMA OSCURO PARA IMAGEN
  //const { layoutConfig } = useContext(LayoutContext);

  return (
    <div className="layout-footer">
      <img
        src={
          "https://static.vecteezy.com/system/resources/previews/000/547/230/original/real-estate-building-logo-icon-vector.jpg"
        }
        alt="Logo"
        width={60}
        height={60}
        className="mr-2"
      />
      <span className="font-medium ml-2">NAME</span>
    </div>
  );
};

export default AppFooter;
