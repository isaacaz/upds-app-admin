import BreadCrumb from "@/components/custom/breadcrumb";
import { UserForm } from "../components/form";
import { useParams } from "react-router-dom";
import { useUser } from "../hooks/use-users";

const breadcrumbItems = [
  {
    title: "Usuarios",
    link: "/usuarios",
  },
  {
    title: "Nuevo",
    link: "/usuarios/new",
  },
];

export default function EditUserPage() {
  const { id = "" } = useParams<{ id: string }>();

  const userQuery = useUser(id);

  if (userQuery.isLoading) return <div>Loading...</div>;
  if (userQuery.isError) return <div>Error: {userQuery.error.message}</div>;

  const user = userQuery.data;

  return (
    <div className="flex-1 space-y-4 p-8">
      <BreadCrumb items={breadcrumbItems} />
      <UserForm initialData={user} />
    </div>
  );
}
