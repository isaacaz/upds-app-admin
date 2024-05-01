import { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTableRowActions } from "./data-table-row-actions";
import { Permission } from "../data/schema";

export const columns: ColumnDef<Permission>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "entity",
    accessorFn: (row) =>
      row?.permissionModule ? row.permissionModule.name : "S/N",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Modulo" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("entity")}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "title",

    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Permiso" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("title")}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "description",
    /*   accessorFn: (row) =>
      row?.ofertaMateria?.materia ? row.ofertaMateria.materia.nombre : 'S/N', */
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Descripcion" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("description")}
        </span>
      </div>
    ),
  },
  /*  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Codigo" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("name")}
        </span>
      </div>
    ),
  }, */
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
];
