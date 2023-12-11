import { useState } from "react";
import { FilterMatchMode } from "primereact/api";
import {
  DataTable,
  DataTableExpandedRows,
  DataTableFilterMeta,
  DataTableValueArray,
} from "primereact/datatable";
import { Column, ColumnBodyOptions } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Image } from "primereact/image";
import {
  AiFillEye,
  AiFillEdit,
  AiFillDelete,
  AiOutlineSend,
} from "react-icons/ai";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { useAnnouncements } from "../../hooks/useAnnouncements";
import ModalAnnouncement from "../../components/announcement/ModalAnnouncement";
import { IAnnouncement } from "../../types/announcement/announcement";
import { BiCheck, BiSearch } from "react-icons/bi";
import { FaExclamationTriangle, FaPlus } from "react-icons/fa";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { IoClose } from "react-icons/io5";
import { Tag } from "primereact/tag";
import "swiper/css";

type TFilterValue = {
  value: string | null;
  matchMode: FilterMatchMode;
};

const filterValue: TFilterValue = {
  value: null,
  matchMode: FilterMatchMode.CONTAINS,
};

const initialStateFilters = {
  global: { ...filterValue },
  title: { ...filterValue },
  description: { ...filterValue },
  category: { ...filterValue },
  date: { ...filterValue },
};

export interface LazyTableState {
  first: number;
  rows: number;
  page: number;
  sortField?: string;
  sortOrder?: number;
  filters: DataTableFilterMeta;
  lastDocPagination?: any;
}

const Announcements = () => {
  /* const [lazyState, setlazyState] = useState<LazyTableState>({
    first: 0,
    rows: 10,
    page: 1,
    sortField: undefined,
    sortOrder: undefined,
    filters: initialStateFilters,
  }); */

  const { announcementsQuery, announcementDeleteMutation } = useAnnouncements({
    params: {},
    query: ["announcementsQuery"],
  });

  const [idAnnouncement, setIdAnnouncement] = useState<string | undefined>(
    undefined
  );
  const [dialogAnnouncement, setDialogAnnouncement] = useState(false);

  const [expandedRows, setExpandedRows] = useState<
    DataTableExpandedRows | DataTableValueArray | undefined
  >(undefined);

  const [globalFilterValue, setGlobalFilterValue] = useState<string>("");
  const [filters, setFilters] = useState(initialStateFilters);

  const hideDialog = () => {
    setIdAnnouncement(undefined);
    setDialogAnnouncement(false);
  };

  const openDialog = (id: string) => {
    setIdAnnouncement(id);
    setDialogAnnouncement(true);
  };

  const onGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const _filters = { ...filters };

    _filters["global"].value = value;
    console.log(_filters);
    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  const header = (
    <>
      <div className="flex flex-wrap gap-2 justify-between items-center">
        <h4 className="!m-0 uppercase">Comunicados</h4>
        <span className="p-input-icon-left flex  items-center">
          <BiSearch size={15} />
          <InputText
            value={globalFilterValue}
            onChange={onGlobalFilterChange}
            placeholder="Buscar..."
          />
        </span>
      </div>
      <div className="mt-2">
        <Button
          label="Nuevo"
          icon={<FaPlus className="mr-2" />}
          rounded
          outlined
          className="mr-2"
          severity="success"
          onClick={() => openDialog("")}
        />
      </div>
    </>
  );

  const formatDateToString = (date: Date) =>
    date.toLocaleDateString("es-Es", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const bodyImageTemplate = (data: IAnnouncement) => {
    return (
      <Image
        src={data.image.url}
        alt={data.title}
        preview
        className="w-20"
        imageClassName="w-20 h-20 object-cover"
      />
    );
  };

  const bodyDateTemplate = (data: IAnnouncement) => (
    <p>{formatDateToString(data.date)}</p>
  );

  const bodyDescriptionTemplate = (data: IAnnouncement) => (
    <div
      dangerouslySetInnerHTML={{ __html: data.description }}
      className="max-h-10 overflow-hidden max-w-xs"
    ></div>
  );

  const rowExpansionTemplate = (data: IAnnouncement) => {
    return (
      <div className="p-2 flex flex-col">
        <label>LIKES {data.like || 0}</label>
        <label>PRIORIDAD {data.priority ? "SI" : "NO"}</label>
        <label>SUPERPRIORIDAD {data.superpriority ? "SI" : "NO"}</label>
      </div>
    );
  };

  const bodyActionsTemplate = (
    rowData: IAnnouncement,
    option: ColumnBodyOptions
  ) => {
    return (
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-0">
        <Button
          text
          icon={<AiFillEye size={20} />}
          rounded
          outlined
          severity="success"
          tooltip="Previsualizar"
          tooltipOptions={{
            position: "top",
          }}
          //  onClick={() => detalles(rowData)}
        />
        <Button
          text
          icon={<AiFillEdit size={20} />}
          rounded
          outlined
          severity="help"
          tooltip="Editar"
          tooltipOptions={{
            position: "top",
          }}
          onClick={() => openDialog(rowData.id || "")}
        />
        <Button
          text
          icon={<AiFillDelete size={20} />}
          rounded
          outlined
          tooltip="Eliminar"
          severity="danger"
          tooltipOptions={{
            position: "top",
          }}
          onClick={() => confirmDeleteArea(rowData)}
        />
        <Button
          text
          icon={<AiOutlineSend size={20} />}
          rounded
          outlined
          tooltip="Enviar Notificacion"
          severity="warning"
          tooltipOptions={{
            position: "top",
          }}
          //  onClick={() => alert("NOTIFICAR NOTICIA")}
        />
      </div>
    );
  };

  const bodyCategoryTemplate = (rowData: IAnnouncement) => {
    return (
      <Tag
        value={rowData.category}
        className="max-w-[8rem] text-ellipsis"
      />
    );
  };

  /* const onFilterApplyClick = (e: ColumnFilterApplyClickEvent) => {
    setFilters({
      ...initialStateFilters,
      //@ts-ignore
      [e.field]: { ...filterValue, value: e.constraints.value },
    });
  }; */

  const confirmDeleteArea = (data: IAnnouncement) => {
    confirmDialog({
      message: "Estas seguro de eliminar?",
      header: "Confirmar",
      acceptClassName: "p-button-danger",
      rejectClassName: "p-button-secondary",
      acceptLabel: "Si",
      icon: (
        <FaExclamationTriangle
          size={20}
          className="mr-2"
        />
      ),
      acceptIcon: (
        <BiCheck
          size={20}
          className="mr-2"
        />
      ),
      rejectIcon: (
        <IoClose
          size={20}
          className="mr-2"
        />
      ),
      accept: async () => {
        await announcementDeleteMutation.mutateAsync(data.id || "");
      },
    });
  };

  return (
    <div className="datatable-scroll-demo">
      <ConfirmDialog />
      <div className="card">
        <DataTable
          dataKey="id"
          frozenWidth="2"
          scrollable
          removableSort
          paginator
          value={announcementsQuery.data}
          loading={announcementsQuery.isLoading}
          header={header}
          filters={filters}
          emptyMessage="Sin Datos."
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Viendo {first} a {last} de {totalRecords} registros"
          rowsPerPageOptions={[10, 25, 50]}
          rows={10}
          globalFilterFields={["title", "description"]}
          //
          /*           filterDisplay="row"
          lazy
          first={lazyState.first}
          rows={lazyState.rows}
          totalRecords={4}
          onPage={onPage}
          onSort={onSort}
          sortField={lazyState.sortField}
          //@ts-ignore
          sortOrder={lazyState.sortOrder} */
          //  onFilter={onFilter}
          //  filters={lazyState.filters}
          expandedRows={expandedRows}
          onRowToggle={(e) => setExpandedRows(e.data)}
          rowExpansionTemplate={rowExpansionTemplate}
        >
          <Column
            expander
            style={{ width: "5rem" }}
          />

          <Column
            field="image"
            body={bodyImageTemplate}
            header="Imagen"
          />
          <Column
            field="title"
            header="Titulo"
            sortable

            /*   filter
            filterPlaceholder="Buscar Titulo"
            showFilterMatchModes={false}
             onFilterApplyClick={onFilterApplyClick}
            showFilterMenuOptions={false} */
          />

          <Column
            field="description"
            bodyClassName={"whitespace-nowrap overflow-hidden text-ellipsis"}
            header="Descripcion"
            body={bodyDescriptionTemplate}
            sortable
            /*  filter
            filterPlaceholder="Buscar Descripcion"
            showFilterMatchModes={false}
            onFilterApplyClick={(x) => {
              console.log(x);
            }}
            showFilterMenuOptions={false} */
          />
          <Column
            field="category"
            header="Categoria"
            body={bodyCategoryTemplate}
            sortable
            align={"center"}
          />

          <Column
            field="date"
            header="Publicacion"
            body={bodyDateTemplate}
            sortable
          />
          <Column
            body={bodyActionsTemplate}
            header="Acciones"
            field="id"
            frozen
            alignFrozen="right"
            className="max-w-[15rem] xl:max-w-[10rem]"
          />
        </DataTable>
      </div>

      <Dialog
        visible={dialogAnnouncement}
        // maximized
        header="Comunicado"
        contentClassName="px-10"
        onHide={hideDialog}
        pt={{
          root: {
            className: "w-[100vw] sm:w-[80vw] md:w-[60vw]",
          },
        }}
        maximizable
        blockScroll
      >
        <ModalAnnouncement
          id={idAnnouncement}
          hideDialog={hideDialog}
        />
      </Dialog>
    </div>
  );
};

export default Announcements;
