import React, { useState, useEffect, useRef } from "react";
import { FilterMatchMode } from "primereact/api";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Tag } from "primereact/tag";
import { Image } from "primereact/image";
import {
  AiFillEye,
  AiFillEdit,
  AiFillDelete,
  AiOutlineSend,
} from "react-icons/ai";

import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Toast } from "primereact/toast";
import { useAnnouncements } from "../../hooks/useAnnouncements";
import ModalAnnouncement from "../../components/announcement/ModalAnnouncement";
import { FaPlus } from "react-icons/fa";
import { BiSearch } from "react-icons/bi";

const Announcements = () => {
  const { announcementsQuery } = useAnnouncements({
    params: {},
    query: ["announcementsQuery"],
  });

  const [idAnnouncement, setIdAnnouncement] = useState<string | undefined>(
    undefined
  );
  const [dialogAnnouncement, setDialogAnnouncement] = useState(false);

  const hideDialog = () => {
    setIdAnnouncement(undefined);
    setDialogAnnouncement(false);
  };

  const openDialog = (id: string) => {
    setIdAnnouncement(id);
    setDialogAnnouncement(true);
  };

  const header = (
    <>
      <h2>Listado de Anuncios</h2>
      <div className="flex justify-between">
        <Button
          label="Nuevo"
          icon={<FaPlus className="mr-2" />}
          rounded
          outlined
          className="mr-2"
          severity="success"
          onClick={() => openDialog("")}
        />
        <span className="p-input-icon-left">
          <BiSearch style={{ fontSize: "1.5rem" }} />
          <InputText
            type="search"
            placeholder="Buscar..."
            onInput={(e) => {
              /*   const target = e.target as HTMLInputElement;
              setGlobalFilter(target.value); */
            }}
          />
        </span>
      </div>
    </>
  );

  /*   const [filtros, setFiltros] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    titulo: { value: null, matchMode: FilterMatchMode.CONTAINS },
    like: { value: null, matchMode: FilterMatchMode.CONTAINS },
    fecha: { value: null, matchMode: FilterMatchMode.CONTAINS },
    texto: { value: null, matchMode: FilterMatchMode.CONTAINS },
    categoria: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });


 

  //listar botonoes de acciones
  const AccionesBotonnes = (rowData, option) => {
    return (
      <React.Fragment>
        <Button
          text
          icon={<AiFillEye size={20} />}
          rounded
          outlined
          severity="success"
          onClick={() => detalles(rowData)}
        />
        <Button
          text
          icon={<AiFillEdit size={20} />}
          rounded
          outlined
          severity="help"
          onClick={() => editarNoticia(rowData, option.rowIndex)}
        />
        <Button
          text
          icon={<AiFillDelete size={20} />}
          rounded
          outlined
          severity="danger"
          onClick={() => mostrarEliminarNoticiaDialogo(rowData)}
        />
        <Button
          text
          icon={<AiOutlineSend size={20} />}
          rounded
          outlined
          severity="warning"
          onClick={() => alert("NOTIFICAR NOTICIA")}
        />
      </React.Fragment>
    );
  };

 */

  return (
    <div className="card ">
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <DataTable
          value={announcementsQuery.data}
          paginator
          rows={10}
          dataKey="id"
          loading={announcementsQuery.isLoading}
          rowsPerPageOptions={[2, 5, 10, 25, 50]}
          header={header}
          // filters={filtros}
          // filterDisplay="row"
          // globalFilterFields={["titulo", "texto", "fecha", "categoria"]}
          emptyMessage="Sin Datos."
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Viendo {first} a {last} de {totalRecords} Noticias"
        >
          <Column
            header="#"
            headerStyle={{ width: "3rem" }}
            body={(data, options) => options.rowIndex + 1}
            bodyStyle={{ fontWeight: "bold" }}
            style={{ minWidth: "1rem", maxWidth: "2rem" }}
          />
          <Column
            field="imagen"
            // body={ImagenNoticia}
            header="Imagen"
            align={"center"}
            style={{ minWidth: "5rem", maxWidth: "5rem" }}
          />
          <Column
            field="titulo"
            header="Titulo"
            sortable
            filter
            filterPlaceholder="Buscar Titulo"
            filterType=""
            align={"center"}
            style={{ minWidth: "20rem", maxWidth: "30rem" }}
          />
          {/* <Column
                        field="like"
                        header="Like"
                        sortable
                        filter
                        filterPlaceholder="Buscar Like"
                        filterType=''
                        align={'center'}
                        style={{ minWidth: '5rem', maxWidth: "15rem" }}
                    /> */}
          <Column
            field="fecha"
            header="Fecha"
            sortable
            filter
            filterPlaceholder="Buscar Fecha"
            filterType=""
            align={"center"}
            style={{ minWidth: "10rem", maxWidth: "15rem" }}
            body={(rowData) => {
              console.log(rowData);
              return (
                <span>
                  {new Date(rowData.fecha).toLocaleDateString("es-Es", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              );
            }}
          />
          <Column
            field="texto"
            bodyClassName={"whitespace-nowrap overflow-hidden text-ellipsis"}
            header="Texto"
            sortable
            filter
            filterPlaceholder="Buscar Texto"
            filterType=""
            align={"center"}
            style={{ minWidth: "10rem", maxWidth: "20rem" }}
          />
          <Column
            field="categoria"
            header="Categoria"
            showFilterMenu={false}
            // body={FilaCategoria}
            filter
            // filterElement={filtroListaCategoria}
            sortable
            align={"center"}
            style={{ minWidth: "10rem", maxWidth: "12rem" }}
          />
          <Column
            // body={AccionesBotonnes}
            header="Acciones"
            exportable={false}
            style={{ minWidth: "14rem" }}
            align={"center"}
          />
        </DataTable>
      </div>

      {/* DIALOGON ELIMINAR NOTICIA */}
      {/*   <Dialog
     //   visible={eliminarNoticiaDialogo}
        style={{ width: "32rem" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
        header="Confirmar"
        modal
     //   footer={eliminarNoticiaDialogoFooter}
      //  onHide={ocultarEliminarNoticiaDialogo}
      >
        <div className="confirmation-content">
          <i
            className="pi pi-exclamation-triangle mr-3"
            style={{ fontSize: "2rem" }}
          />
          {noticia && (
            <span>
              ¿Estás seguro de que quieres eliminar <b>{noticia.titulo}</b>?
            </span>
          )}
        </div>
      </Dialog>

      <FormularioRegistro
        _mostrar={ver}
        _cerrar={() => mostrar(false)}
        _noticia={noticia}
        _retorno={entrada}
      />
      <DetalleNoticia
        _mostrar2={verr}
        _cerrar2={() => detalle(false)}
        _noticia2={noticia}
      /> */}

      <Dialog
        visible={dialogAnnouncement}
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
