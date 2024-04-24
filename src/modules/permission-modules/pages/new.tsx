import BreadCrumb from "@/components/custom/breadcrumb";
import { PermissionForm } from "../components/form";

const breadcrumbItems = [
  {
    title: "Modulos Permisos",
    link: "/permisos-modulos",
  },
  {
    title: "Nuevo",
    link: "/permisos-modulos/new",
  },
];

export default function NewPermissionModulePage() {
  return (
    <div className="flex-1 space-y-4 p-8">
      <BreadCrumb items={breadcrumbItems} />
      <PermissionForm initialData={null} />
    </div>
  );
}
