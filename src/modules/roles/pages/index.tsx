import RolesList from "../components/roles-list";
import { useRoles } from "../hooks/use-roles";

const RolesPage = () => {
  return (
    <div className="p-8">
      <header className="flex-col flex gap-3 mb-8">
        <h1 className="font-bold text-3xl">Lista de Roles</h1>
        <p>
          Un rol proporciona acceso a menús y funciones predefinidos para que,
          según el rol asignado, un usuario pueda tener acceso a lo que
          necesita.
        </p>
      </header>
      <RolesList />
    </div>
  );
};
export default RolesPage;
