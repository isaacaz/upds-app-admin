import { DataTable } from "../components/data-table";
import { columns } from "../components/columns";

import { Separator } from "@/components/ui/separator";

import { Heading } from "@/components/ui/heading";
import { usePermissionsModule } from "../hooks/use-permissions-module";

export default function PermissionModulesPage() {
  const permissionModulesQuery = usePermissionsModule();

  if (permissionModulesQuery.isLoading) return <div>Loading...</div>;
  if (permissionModulesQuery.isPending) return <div>isPending...</div>;
  if (permissionModulesQuery.isError) return <div>Error...</div>;

  const permissionModules = permissionModulesQuery.data ?? [];

  return (
    <div className="flex flex-col gap-5 p-8">
      <div className="flex items-start justify-between">
        <Heading
          title={`Modulos Permisos`}
          description="Listado de modulos para los permisos"
        />
      </div>
      <Separator />

      <DataTable data={permissionModules} columns={columns} />
    </div>
  );
}
