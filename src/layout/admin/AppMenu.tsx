import { menu } from "../../routes/layoutMenu";
import AppMenuitem from "./AppMenuitem";
import { MenuProvider } from "./";
import { useAuth } from "../../hooks";

const AppMenu = () => {
  const { usuario } = useAuth();
  // console.log(user.account);
  return (
    <MenuProvider>
      <ul className="layout-menu">
        {menu.map((item, i) => {
          // console.log(item.rol?.includes(user.account.rol));
          if (!item?.seperator) {
            return (
              <AppMenuitem
                item={item}
                root={true}
                index={i}
                key={item.label + i}
              />
            );
          } else {
            return <li className="menu-separator"></li>;
          }
        })}
      </ul>
    </MenuProvider>
  );
};

export default AppMenu;
