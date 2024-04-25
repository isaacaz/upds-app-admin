import { DataTable } from "../components/data-table";
import { columns } from "../components/columns";

import { Separator } from "@/components/ui/separator";

import { Heading } from "@/components/ui/heading";
import { usePermissions } from "../hooks/use-permissions";
import { Button } from "@/components/ui/button";
import { File, ListFilter, PlusCircle } from "lucide-react";

export default function PermissionsPage() {
  const permissionsQuery = usePermissions();

  if (permissionsQuery.isLoading) return <div>Loading...</div>;
  if (permissionsQuery.isPending) return <div>isPending...</div>;
  if (permissionsQuery.isError) return <div>Error...</div>;

  const permissions = permissionsQuery.data ?? [];

  const sortedData = permissions.toSorted((a, b) =>
    (a.permissionModule?.name ?? "").localeCompare(
      b.permissionModule?.name ?? ""
    )
  );

  return (
    <div className="flex flex-col gap-5 p-8">
      <div className="flex items-start justify-between">
        <Heading
          title={`Permisos`}
          description="Listado de permisos disponibles en la aplicación."
        />
      </div>
      <Separator />

      <DataTable data={sortedData} columns={columns} />
    </div>
  );
}
