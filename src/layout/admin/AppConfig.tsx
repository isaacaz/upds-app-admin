import { useContext, useEffect, useState } from "react";
import { Button } from "primereact/button";
import { Sidebar } from "primereact/sidebar";
import { classNames } from "primereact/utils";
import { FaCircle, FaMoon, FaSun } from "react-icons/fa";
import { LayoutContext } from "./context/layoutcontext";
import {
  AppConfigProps,
  LayoutConfig,
  LayoutState,
} from "../../types/layout/layout";
import { BiCog, BiMinus, BiPlus } from "react-icons/bi";

const AppConfig = (props: AppConfigProps) => {
  const [scales] = useState([11, 12, 13, 14, 15, 16, 17]);
  const { layoutConfig, setLayoutConfig, layoutState, setLayoutState } =
    useContext(LayoutContext);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const onConfigButtonClick = () => {
    setLayoutState((prevState: LayoutState) => ({
      ...prevState,
      configSidebarVisible: true,
    }));
  };

  const onConfigSidebarHide = () => {
    setLayoutState((prevState: LayoutState) => ({
      ...prevState,
      configSidebarVisible: false,
    }));
  };

  const toggleDarkMode = () => {
    if (layoutConfig.theme == "light") {
      changeTheme("dark");
      setIsDarkMode(true);
    } else {
      changeTheme("light");
      setIsDarkMode(false);
    }
  };

  const changeTheme = (theme: string) => {
    const themeLink = document.getElementById("theme-css") as HTMLLinkElement;
    const themeHref = themeLink ? themeLink.getAttribute("href") : null;
    const newHref = themeHref
      ? themeHref.replace(layoutConfig.theme, theme)
      : null;

    replaceLink(themeLink, newHref, () => {
      setLayoutConfig((prevState: LayoutConfig) => ({
        ...prevState,
        theme,
        colorScheme: theme,
      }));
    });
  };

  const replaceLink = (
    linkElement: HTMLLinkElement,
    href: string | null,
    onComplete: any
  ) => {
    if (!linkElement || !href) {
      return;
    }

    const id = linkElement.getAttribute("id") as string;
    const cloneLinkElement = linkElement.cloneNode(true) as HTMLLinkElement;

    cloneLinkElement.setAttribute("href", href);
    cloneLinkElement.setAttribute("id", id + "-clone");

    linkElement.parentNode?.insertBefore(
      cloneLinkElement,
      linkElement.nextSibling
    );

    cloneLinkElement.addEventListener("load", () => {
      linkElement.remove();

      const element = document.getElementById(id); // re-check
      element && element.remove();

      cloneLinkElement.setAttribute("id", id);
      onComplete && onComplete();
    });
  };

  const decrementScale = () => {
    setLayoutConfig((prevState: LayoutConfig) => ({
      ...prevState,
      scale: prevState.scale - 1,
    }));
  };

  const incrementScale = () => {
    setLayoutConfig((prevState: LayoutConfig) => ({
      ...prevState,
      scale: prevState.scale + 1,
    }));
  };

  const applyScale = () => {
    document.documentElement.style.fontSize = layoutConfig.scale + "px";
  };

  useEffect(() => {
    applyScale();
  }, [layoutConfig.scale]);

  return (
    <>
      <button
        className="layout-config-button p-link "
        style={{ display: "grid", placeContent: "center" }}
        type="button"
        onClick={onConfigButtonClick}
      >
        <BiCog
          size={18}
          className=" pi-spin"
        />
      </button>

      <Sidebar
        visible={layoutState.configSidebarVisible}
        onHide={onConfigSidebarHide}
        position="right"
        className="layout-config-sidebar w-20rem"
      >
        <h5>Escala</h5>
        <div className="flex align-items-center">
          <Button
            icon={<BiMinus size={20} />}
            type="button"
            onClick={decrementScale}
            className="p-button-text p-button-rounded w-2rem h-2rem mr-2"
            disabled={layoutConfig.scale === scales[0]}
          ></Button>
          <div className="flex gap-2 items-center">
            {scales.map((item) => {
              return (
                <FaCircle
                  size={10}
                  className={classNames({
                    "text-gray-500": item === layoutConfig.scale,
                    "text-gray-300": item !== layoutConfig.scale,
                  })}
                  key={item}
                />
              );
            })}
          </div>
          <Button
            icon={<BiPlus />}
            type="button"
            onClick={incrementScale}
            className="p-button-text p-button-rounded w-2rem h-2rem ml-2"
            disabled={layoutConfig.scale === scales[scales.length - 1]}
          ></Button>
        </div>

        <h5>TEMA</h5>
        <Button
          icon={isDarkMode ? <FaSun /> : <FaMoon />}
          onClick={toggleDarkMode}
          severity="info"
        />
      </Sidebar>
    </>
  );
};

export default AppConfig;
