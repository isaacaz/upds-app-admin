import { useRef, useState } from "react";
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
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Galleria, GalleriaResponsiveOptions } from "primereact/galleria";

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
  const galleria = useRef(null);
  const responsiveOptions: GalleriaResponsiveOptions[] = [
    {
      breakpoint: "1500px",
      numVisible: 5,
    },
    {
      breakpoint: "1024px",
      numVisible: 3,
    },
    {
      breakpoint: "768px",
      numVisible: 2,
    },
    {
      breakpoint: "560px",
      numVisible: 1,
    },
  ];

  const itemTemplate = (item: IAnnouncement["image"]) => {
    return (
      <img
        src={item.url}
        alt={item.filename}
        style={{ width: "100%", display: "block" }}
      />
    );
  };

  const thumbnailTemplate = (item: IAnnouncement["image"]) => {
    return (
      <img
        src={item.url}
        alt={item.filename}
        style={{ display: "block" }}
      />
    );
  };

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
      <>
        <Carousel data={data} />
        {/* <Galleria
          ref={galleria}
          value={data.images}
          responsiveOptions={responsiveOptions}
          numVisible={9}
          style={{ maxWidth: "50%" }}
          circular
          fullScreen
          showItemNavigators
          item={itemTemplate}
          thumbnail={thumbnailTemplate}
        />
        <Button label="hola" onClick={() => galleria.current.show()} />
     

        <Swiper
          slidesPerView={1}
          className="select-none cursor-grab w-[10rem]"
          direction="horizontal"
          modules={[Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
        >
          {data?.images.map((image, i) => (
            <SwiperSlide
              key={`${image.filename}-${i}`}
              style={{
                width: "10rem",
              }}
            >
              <Image
                preview
                src={image.url}
                alt={image.filename}
                className="w-full"
                imageClassName="block  w-full h-[10rem] object-cover"
                // Revoke data uri after image is loaded
                onLoad={() => {
                  //   URL.revokeObjectURL(file.preview);
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper> */}
      </>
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

  const bodyActionsTemplate = (rowData: IAnnouncement) => {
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

type Props = {
  data: IAnnouncement;
};
export const Carousel: React.FC<Props> = ({ data }) => {
  const galleria = useRef<any>(null);
  const responsiveOptions: GalleriaResponsiveOptions[] = [
    {
      breakpoint: "1500px",
      numVisible: 5,
    },
    {
      breakpoint: "1024px",
      numVisible: 3,
    },
    {
      breakpoint: "768px",
      numVisible: 2,
    },
    {
      breakpoint: "560px",
      numVisible: 1,
    },
  ];

  const itemTemplate = (item: IAnnouncement["image"]) => {
    return (
      <img
        src={item.url}
        alt={item.filename}
        style={{ width: "50%", display: "block" }}
      />
    );
  };

  const thumbnailTemplate = (item: IAnnouncement["image"]) => {
    return (
      <img
        src={item.url}
        alt={item.filename}
        style={{ display: "block" }}
      />
    );
  };

  return (
    <>
      <Galleria
        ref={galleria}
        value={data.images}
        responsiveOptions={responsiveOptions}
        numVisible={9}
        style={{ maxWidth: "50%" }}
        circular
        fullScreen
        showItemNavigators
        item={itemTemplate}
        thumbnail={thumbnailTemplate}
      />

      {/* <Image
      src={data.image.url}
      alt={data.title}
      preview
      className="w-20"
      imageClassName="w-20 h-20 object-cover"
    /> */}
      <Swiper
        slidesPerView={1}
        className="select-none cursor-grab w-[10rem]"
        onClick={() => galleria.current.show()}
        direction="horizontal"
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      >
        {data?.images?.map((image, i) => (
          <SwiperSlide
            key={`${image.filename}-${i}`}
            style={{
              width: "10rem",
            }}
          >
            {/*  <Image
              preview
              src={image.url}
              alt={image.filename}
              className="w-full p-image p-component p-image-preview-container"
              imageClassName="block  w-full h-[10rem] object-cover"
              // Revoke data uri after image is loaded

              onLoad={() => {
                //   URL.revokeObjectURL(file.preview);
              }}
            /> */}

            <span className="p-image p-component w-full p-image p-component p-image-preview-container ">
              <img
                src={image.url}
                className="block  w-full h-[10rem] object-cover"
                data-pc-section="image"
                alt={image.filename}
              />

              <div className="p-image-preview-indicator absolute top-0 right-0 bottom-0 left-0 items-center justify-center  flex ">
                <svg
                  width={14}
                  height={14}
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="p-icon p-image-preview-icon"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.0535499 7.25213C0.208567 7.59162 2.40413 12.4 7 12.4C11.5959 12.4 13.7914 7.59162 13.9465 7.25213C13.9487 7.2471 13.9506 7.24304 13.952 7.24001C13.9837 7.16396 14 7.08239 14 7.00001C14 6.91762 13.9837 6.83605 13.952 6.76001C13.9506 6.75697 13.9487 6.75292 13.9465 6.74788C13.7914 6.4084 11.5959 1.60001 7 1.60001C2.40413 1.60001 0.208567 6.40839 0.0535499 6.74788C0.0512519 6.75292 0.0494023 6.75697 0.048 6.76001C0.0163137 6.83605 0 6.91762 0 7.00001C0 7.08239 0.0163137 7.16396 0.048 7.24001C0.0494023 7.24304 0.0512519 7.2471 0.0535499 7.25213ZM7 11.2C3.664 11.2 1.736 7.92001 1.264 7.00001C1.736 6.08001 3.664 2.80001 7 2.80001C10.336 2.80001 12.264 6.08001 12.736 7.00001C12.264 7.92001 10.336 11.2 7 11.2ZM5.55551 9.16182C5.98308 9.44751 6.48576 9.6 7 9.6C7.68891 9.59789 8.349 9.32328 8.83614 8.83614C9.32328 8.349 9.59789 7.68891 9.59999 7C9.59999 6.48576 9.44751 5.98308 9.16182 5.55551C8.87612 5.12794 8.47006 4.7947 7.99497 4.59791C7.51988 4.40112 6.99711 4.34963 6.49276 4.44995C5.98841 4.55027 5.52513 4.7979 5.16152 5.16152C4.7979 5.52513 4.55027 5.98841 4.44995 6.49276C4.34963 6.99711 4.40112 7.51988 4.59791 7.99497C4.7947 8.47006 5.12794 8.87612 5.55551 9.16182ZM6.2222 5.83594C6.45243 5.6821 6.7231 5.6 7 5.6C7.37065 5.6021 7.72553 5.75027 7.98762 6.01237C8.24972 6.27446 8.39789 6.62934 8.4 7C8.4 7.27689 8.31789 7.54756 8.16405 7.77779C8.01022 8.00802 7.79157 8.18746 7.53575 8.29343C7.27994 8.39939 6.99844 8.42711 6.72687 8.37309C6.4553 8.31908 6.20584 8.18574 6.01005 7.98994C5.81425 7.79415 5.68091 7.54469 5.6269 7.27312C5.57288 7.00155 5.6006 6.72006 5.70656 6.46424C5.81253 6.20842 5.99197 5.98977 6.2222 5.83594Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </span>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};
export default Announcements;
