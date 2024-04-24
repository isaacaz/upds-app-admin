import { Cross2Icon } from "@radix-ui/react-icons";
import { Table } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTableViewOptions } from "../components/data-table-view-options";

import { DataTableFacetedFilter } from "./data-table-faceted-filter";
import { DataTableToolbarOptions } from "./data-table-toolbar-options";
import { usePermissionsModule } from "@/modules/permission-modules/hooks/use-permissions-module";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;

  const permissionsModuleQuery = usePermissionsModule();

  const entities =
    permissionsModuleQuery.data?.map((entity) => ({
      value: entity.name,
      label: entity.name,
    })) ?? [];

  return (
    <div className="flex  flex-col  gap-4">
      <div className="flex flex-1 flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:space-x-2">
        <Input
          placeholder="Buscar..."
          onChange={(event) =>
            table.setGlobalFilter(event.target.value || undefined)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
      </div>

      <div className="flex justify-between items-center">
        {table.getColumn("entity") && (
          <DataTableFacetedFilter
            column={table.getColumn("entity")}
            title="Modulo"
            options={entities}
          />
        )}
        {/*   {table.getColumn("priority") && (
          <DataTableFacetedFilter
            column={table.getColumn("priority")}
            title="Priority"
            options={priorities}
          />
        )} */}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reiniciar
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}

        <div className="ml-auto flex items-center gap-2">
          <DataTableViewOptions table={table} />
          <DataTableToolbarOptions table={table} />
        </div>
      </div>
    </div>
  );
}
