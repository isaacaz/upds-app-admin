import React, { useEffect, useContext } from "react";
import { Link, useLocation, useNavigation } from "react-router-dom";
import { CSSTransition } from "react-transition-group";
import { Ripple } from "primereact/ripple";
import { classNames } from "primereact/utils";
import { MenuContext } from "./";
import { AppMenuItemProps } from "../../types/layout/layout";
import { BiChevronDown } from "react-icons/bi";
import { useAuth } from "../../hooks/useAuth";

const AppMenuitem = (props: AppMenuItemProps) => {
  const { usuario } = useAuth();

  const location = useLocation();

  const { activeMenu, setActiveMenu } = useContext(MenuContext);
  const router = useNavigation();
  const item = props.item;
  const key = props.parentKey
    ? props.parentKey + "-" + props.index
    : String(props.index);

  const isActiveRoute = item!.to && location?.pathname === item!.to;
  const active = activeMenu === key || activeMenu.startsWith(key + "-");

  useEffect(() => {
    if (item!.to && router.location?.pathname === item!.to) setActiveMenu(key);

    if (isActiveRoute) setActiveMenu(key);
  }, []);

  const itemClick = (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    //avoid processing disabled items
    if (item!.disabled) {
      event.preventDefault();
      return;
    }

    //execute command
    if (item!.command) {
      item!.command({ originalEvent: event, item: item });
    }

    // toggle active state
    if (item!.items) setActiveMenu(active ? (props.parentKey as string) : key);
    else setActiveMenu(key);
  };
  const nodeRef = React.useRef(null);
  const subMenu = item!.items && item!.visible !== false && (
    <CSSTransition
      nodeRef={nodeRef}
      timeout={{ enter: 1000, exit: 450 }}
      classNames="layout-submenu"
      in={props.root ? true : active}
      key={item!.label}
    >
      <ul ref={nodeRef}>
        {item!.items.map((child: any, i: any) => {
          return (
            <AppMenuitem
              item={child}
              index={i}
              className={child.badgeClass}
              parentKey={key}
              key={child.label}
            />
          );
        })}
      </ul>
    </CSSTransition>
  );

  return (
    <li
      className={classNames({
        "layout-root-menuitem": props.root,
        "active-menuitem": active,
      })}
    >
      {props.root && item && item.visible !== false && (
        <div className="layout-menuitem-root-text">{item.label}</div>
      )}
      {(!item?.to || item?.items) && item && item.visible !== false ? (
        <a
          href={item.url}
          onClick={(e) => itemClick(e)}
          className={classNames(item.class, "p-ripple")}
          target={item.target}
          tabIndex={0}
        >
          {item?.icon && item.icon}
          <span className="layout-menuitem-text">{item.label}</span>
          {item?.items && (
            <BiChevronDown
              className="layout-submenu-toggler"
              size={20}
            />
          )}
        </a>
      ) : null}

      {item?.to && !item?.items && item && item.visible !== false ? (
        <Link
          to={item.to}
          replace={item.replaceUrl}
          target={item.target}
          onClick={(e) => itemClick(e)}
          className={classNames(item.class, "p-ripple", {
            "active-route": isActiveRoute,
          })}
          tabIndex={0}
        >
          {item?.icon && item.icon}
          <span className="layout-menuitem-text">{item.label}</span>
          {item?.items && (
            <i className="pi pi-fw pi-angle-down layout-submenu-toggler"></i>
          )}
        </Link>
      ) : null}

      {subMenu}
    </li>
  );
};

export default AppMenuitem;
