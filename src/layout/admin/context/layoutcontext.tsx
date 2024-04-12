import { useState, createContext, useEffect } from "react";
import {
  LayoutState,
  ChildContainerProps,
  LayoutConfig,
  LayoutContextProps,
} from "../../../types/layout/layout";
export const LayoutContext = createContext({} as LayoutContextProps);

const initialLayoutConfig = {
  ripple: true,
  inputStyle: "outlined",
  menuMode: "static",
  colorScheme: "light",
  theme: "light",
  scale: 13,
};

const initialLayout = {
  staticMenuDesktopInactive: false,
  overlayMenuActive: false,
  profileSidebarVisible: false,
  configSidebarVisible: false,
  staticMenuMobileActive: false,
  menuHoverActive: false,
};

export const LayoutProvider = ({ children }: ChildContainerProps) => {
  const layoutConfigStore: LayoutConfig =
    localStorage?.settingsLayout && JSON?.parse(localStorage?.settingsLayout);
  const [layoutConfig, setLayoutConfig] = useState<LayoutConfig>(
    layoutConfigStore || initialLayoutConfig
  );

  const layoutStore: LayoutState =
    localStorage?.settingsMenu && JSON?.parse(localStorage?.settingsMenu);
  const [layoutState, setLayoutState] = useState<LayoutState>(
    {
      ...layoutStore,
      configSidebarVisible: false,
      staticMenuMobileActive: false,
    } || initialLayout
  );

  const onMenuToggle = () => {
    if (isOverlay()) {
      setLayoutState((prevLayoutState: any) => ({
        ...prevLayoutState,
        overlayMenuActive: !prevLayoutState.overlayMenuActive,
      }));
    }

    if (isDesktop()) {
      setLayoutState((prevLayoutState: any) => ({
        ...prevLayoutState,
        staticMenuDesktopInactive: !prevLayoutState.staticMenuDesktopInactive,
      }));
    } else {
      setLayoutState((prevLayoutState: any) => ({
        ...prevLayoutState,
        staticMenuMobileActive: !prevLayoutState.staticMenuMobileActive,
      }));
    }
  };

  const showProfileSidebar = () => {
    setLayoutState((prevLayoutState: any) => ({
      ...prevLayoutState,
      profileSidebarVisible: !prevLayoutState.profileSidebarVisible,
    }));
  };

  const isOverlay = () => {
    return layoutConfig.menuMode === "overlay";
  };

  const isDesktop = () => {
    return window.innerWidth > 991;
  };

  const value: LayoutContextProps = {
    layoutConfig,
    setLayoutConfig,
    layoutState,
    setLayoutState,
    onMenuToggle,
    showProfileSidebar,
  };

  useEffect(() => {
    localStorage.setItem("settingsMenu", JSON.stringify(layoutState));
  }, [layoutState]);

  useEffect(() => {
    localStorage.setItem("settingsLayout", JSON.stringify(layoutConfig));

    if (layoutConfig.theme == "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, [layoutConfig]);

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

  useEffect(() => {
    const themeLink = document.getElementById("theme-css") as HTMLLinkElement;
    const themeHref = themeLink ? themeLink.getAttribute("href") : null;

    const newHref = themeHref
      ? themeHref.replace("light", layoutConfig.theme)
      : null;

    /* console.log({
      themeLink,
      themeHref,
      newHref,
    }); */

    replaceLink(themeLink, newHref, () => {
      setLayoutConfig((prevState: LayoutConfig) => ({
        ...prevState,
        theme: layoutConfig.theme,
        colorScheme: layoutConfig.theme,
      }));
    });
  }, []);

  return (
    <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
  );
};
