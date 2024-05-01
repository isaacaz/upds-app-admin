import BreadCrumb from "@/components/custom/breadcrumb";
import { PermissionForm } from "../components/form";

const breadcrumbItems = [
  {
    title: "Permisos",
    link: "/permisos",
  },
  {
    title: "Nuevo",
    link: "/permisos/new",
  },
];

export default function NewPermissionPage() {
  return (
    <div className="flex-1 space-y-4 p-8">
      <BreadCrumb items={breadcrumbItems} />
      <PermissionForm initialData={null} />
    </div>
  );
}
