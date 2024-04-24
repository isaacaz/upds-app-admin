import BreadCrumb from "@/components/custom/breadcrumb";
import { PermissionForm } from "../components/form";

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

export default function NewUserPage() {
  return (
    <div className="flex-1 space-y-4 p-8">
      <BreadCrumb items={breadcrumbItems} />
      <PermissionForm initialData={null} />
    </div>
  );
}
