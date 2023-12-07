import { forwardRef, useContext, useImperativeHandle, useRef } from "react";
import { Link } from "react-router-dom";

import { classNames } from "primereact/utils";
import { AppTopbarRef } from "../../types/layout/layout";
import { LayoutContext } from "./";
import { useAuth } from "../../hooks/useAuth";
import { HiOutlineBars3 } from "react-icons/hi2";
import { ProfileAuth } from "../../components/ProfileAuth";
//import { ProfileAuth } from '../../components';

const AppTopbar = forwardRef<AppTopbarRef>((props, ref) => {
  const { onMenuToggle, layoutConfig } = useContext(LayoutContext);

  const menubuttonRef = useRef(null);
  const topbarmenuRef = useRef(null);
  const topbarmenubuttonRef = useRef(null);

  useImperativeHandle(ref, () => ({
    menubutton: menubuttonRef.current,
    topbarmenu: topbarmenuRef.current,
    topbarmenubutton: topbarmenubuttonRef.current,
  }));

  const { onLogout } = useAuth();

  return (
    <div className="layout-topbar">
      <Link
        to="/home"
        className="layout-topbar-logo hidden"
      >
        <img
          src={`https://static.vecteezy.com/system/resources/previews/000/547/230/original/real-estate-building-logo-icon-vector.jpg`}
          alt="logo"
          width={100}
          height={100}
        />
        <span
          className="text-xl font-bold"
          style={{ letterSpacing: ".2rem" }}
        >
          ADMICASAS
        </span>
      </Link>

      <button
        ref={menubuttonRef}
        type="button"
        className="p-link layout-menu-button layout-topbar-button"
        onClick={onMenuToggle}
      >
        <HiOutlineBars3 size={30} />
      </button>

      <div className="p-link layout-topbar-menu-button layout-topbar-button">
        <ProfileAuth />
      </div>

      <div className={classNames("layout-topbar-menu ")}></div>
    </div>
  );
});

AppTopbar.displayName = "AppTopbar";

export default AppTopbar;
