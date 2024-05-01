import { DataTable } from "../components/data-table";
import { columns } from "../components/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { useUsers } from "../hooks/use-users";

export default function UsersPage() {
  const usersQuery = useUsers();

  if (usersQuery.isLoading) return <div>Loading...</div>;
  if (usersQuery.isPending) return <div>isPending...</div>;
  if (usersQuery.isError) return <div>Error...</div>;

  const permissions = usersQuery.data ?? [];

  return (
    <div className="flex flex-col gap-5 p-8">
      <div className="flex items-start justify-between">
        <Heading
          title={`Usuarios`}
          description="Listado de usuarios en la aplicación."
        />
      </div>
      <Separator />

      <DataTable data={permissions} columns={columns} />
    </div>
  );
}
