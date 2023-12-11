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
import ModalAnnouncement from "../../components/announcement/ModalAnnouncement";
import { IAnnouncement } from "../../types/announcement/announcement";
import { BiCheck, BiSearch } from "react-icons/bi";
import { FaExclamationTriangle, FaPlus } from "react-icons/fa";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { IoClose } from "react-icons/io5";
import { Tag } from "primereact/tag";
import { useNotifications } from "../../hooks/useNotifications";
import { useForm } from "react-hook-form";
import { INotification } from "../../types/notification/notification";
import { InputTextarea } from "primereact/inputtextarea";
import clsx from "clsx";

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

const Notifications = () => {
  const { notificationsQuery, notificationDeleteMutation } = useNotifications({
    params: {},
    query: ["notificationsQuery"],
  });

  const [dialogAnnouncement, setDialogAnnouncement] = useState(false);

  const [globalFilterValue, setGlobalFilterValue] = useState<string>("");
  const [filters, setFilters] = useState(initialStateFilters);

  const hideDialog = () => {
    setDialogAnnouncement(false);
  };

  const openDialog = (id: string) => {
    //  setIdAnnouncement(id);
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
        <h4 className="!m-0 uppercase">Notificaciones</h4>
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

  const formatDateToString = (date: Date) => {
    if (!date) return "NAN";

    return date.toLocaleDateString("es-Es");
  };

  const bodyDateTemplate = (data: IAnnouncement) => (
    <p>{formatDateToString(data.date)}</p>
  );

  const bodyActionsTemplate = (rowData: IAnnouncement) => {
    return (
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-0">
        {/* <Button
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
        /> */}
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
          onClick={() => confirmDelete(rowData)}
        />
        <Button
          text
          icon={<AiOutlineSend size={20} />}
          rounded
          outlined
          tooltip="Reenviar Notificacion"
          severity="warning"
          tooltipOptions={{
            position: "top",
          }}
          //  onClick={() => alert("NOTIFICAR NOTICIA")}
        />
      </div>
    );
  };

  const confirmDelete = (data: IAnnouncement) => {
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
        await notificationDeleteMutation.mutateAsync(data.id || "");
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
          value={notificationsQuery.data}
          loading={notificationsQuery.isLoading}
          header={header}
          filters={filters}
          emptyMessage="Sin Datos."
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Viendo {first} a {last} de {totalRecords} registros"
          rowsPerPageOptions={[10, 25, 50]}
          rows={10}
          globalFilterFields={["title", "description"]}
        >
          <Column
            field="title"
            header="Titulo"
            sortable
            className="max-w-[10rem]"
          />

          <Column
            field="body"
            bodyClassName={"whitespace-nowrap overflow-hidden text-ellipsis"}
            header="Descripcion"
            className="max-w-xs"
            sortable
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
            className="max-w-[7rem] "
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
            className: "w-[100vw] sm:w-[30vw]",
          },
        }}
        blockScroll
      >
        <ModalNotification hideDialog={hideDialog} />
      </Dialog>
    </div>
  );
};

type PropsModal = {
  hideDialog: () => void;
};

const ModalNotification: React.FC<PropsModal> = ({ hideDialog }) => {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<INotification>({
    mode: "onChange",
    defaultValues: {
      title: "",
      body: "",
      date: new Date(),
    },
  });

  const { notificationCreateMutation } = useNotifications({
    params: {},
  });

  const onSubmit = async (data: INotification) => {
    await notificationCreateMutation.mutateAsync(data);

    hideDialog();
  };
  return (
    <form
      className="space-y-6"
      action="#"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <label
          htmlFor="title"
          className="block mb-2 text-sm font-medium "
        >
          Titulo
        </label>

        <InputText
          className={clsx([
            "w-full",
            {
              "p-invalid": errors.title || watch("title").length >= 100,
            },
          ])}
          maxLength={100}
          autoComplete="off"
          {...register("title", {
            required: "El titulo es obligatorio",
          })}
        />
        <small
          className={clsx({
            "text-gray-400": errors?.title,
            "text-red-500": watch("title").length >= 100,
          })}
        >
          {watch("title")?.length}/100
        </small>

        {errors.title ? (
          <small className="text-red-500">{errors.title.message}</small>
        ) : null}
      </div>
      <div>
        <label
          htmlFor="password"
          className="block mb-2 text-sm font-medium e"
        >
          Mensaje
        </label>

        <InputTextarea
          className={clsx([
            "w-full",
            {
              "p-invalid": errors?.body || watch("body").length >= 300,
            },
          ])}
          rows={4}
          autoResize
          maxLength={300}
          {...register("body", {
            required: "El titulo es obligatorio",
          })}
        />
        <small
          className={clsx({
            "text-gray-400": errors?.body,
            "text-red-500": watch("body").length >= 300,
          })}
        >
          {watch("body")?.length}/300
        </small>

        {errors.body ? (
          <small className="text-red-500">{errors.body.message}</small>
        ) : null}
      </div>
      <div className="flex justify-between">
        <Button
          icon="pi pi-send"
          severity="success"
          label="Enviar"
          className="w-full"
          loading={notificationCreateMutation.isPending}
        />
      </div>
    </form>
  );
};

export default Notifications;
