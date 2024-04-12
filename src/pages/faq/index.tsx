import { useState } from "react";
import { Button } from "primereact/button";
import { Toolbar } from "primereact/toolbar";
import { Link, useNavigate } from "react-router-dom";
import { useFaq } from "../../hooks";
import { InputText } from "primereact/inputtext";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tooltip } from "primereact/tooltip";
import ReactQuill from "react-quill";
import {
  AiFillDelete,
  AiFillEdit,
  AiFillEye,
  AiOutlineSend,
} from "react-icons/ai";
import { Dialog } from "primereact/dialog";

export default function Faq() {
  const navigate = useNavigate();
  const { data, isLoading, isError, deleteFaq } = useFaq({
    firstFetch: true,
  });

  const [globalFilter, setGlobalFilter] = useState<any>(null);
  const [selectedItems, setSelectedItems] = useState<any>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const leftToolbarTemplate = () => {
    return (
      <div className="flex flex-wrap gap-2">
        <Button
          label="Nuevo"
          icon="pi pi-plus"
          severity="success"
          onClick={() => navigate("/faq/create")}
        />
        <Button
          label="Eliminar"
          icon="pi pi-trash"
          severity="danger"
          disabled={!selectedItems || !selectedItems?.lenght}
        />
      </div>
    );
  };

  const header = (
    <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
      <h4 className="m-0">Preguntas Frecuentes</h4>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          type="search"
          onInput={(e: any) => setGlobalFilter(e.target.value)}
          placeholder="Buscar..."
        />
      </span>
    </div>
  );

  const actionsButtons = (rowData: any, option: any) => {
    return (
      <>
        <Button
          text
          icon={<AiFillEye size={20} />}
          rounded
          outlined
          severity="success"
          onClick={() => setSelectedItem(rowData)}
        />
        <Link to={`/faq/edit/${rowData.id}`}>
          <Button
            text
            icon={<AiFillEdit size={20} />}
            rounded
            outlined
            severity="help"
            onClick={() => {}}
          />
        </Link>
        <Button
          text
          icon={<AiFillDelete size={20} />}
          rounded
          outlined
          severity="danger"
          onClick={() => deleteFaq(rowData)}
        />
        {/*      <Button text icon={<AiOutlineSend size={20} />} rounded outlined severity="warning" onClick={() => { }} /> */}
      </>
    );
  };

  /*   if (isLoading) return <h1>CARGANDO</h1>; */

  return (
    <div className="card">
      {/*   <Link to="/faq/create">
                <Button label='Crear' />
            </Link> */}

      <Dialog
        header="Pregunta Frecuente"
        visible={selectedItem}
        onHide={() => setSelectedItem(null)}
        style={{ width: "50vw" }}
        breakpoints={{ "960px": "75vw", "641px": "100vw" }}
      >
        <label>
          {" "}
          <strong>Titulo:</strong>
        </label>
        <p>{selectedItem?.titulo}</p>
        <label>
          {" "}
          <strong>Categoria:</strong>
        </label>
        <p>{selectedItem?.categoria}</p>
        <label>
          {" "}
          <strong>Descripcion:</strong>
        </label>
        <div
          dangerouslySetInnerHTML={{ __html: selectedItem?.descripcion }}
        ></div>
      </Dialog>

      <Toolbar
        className="mb-4"
        start={leftToolbarTemplate}
      ></Toolbar>

      <DataTable
        value={data}
        dataKey="id"
        loading={isLoading}
        selection={selectedItems}
        onSelectionChange={(e) => setSelectedItems(e.value)}
        stateStorage="local"
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25]}
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
        globalFilter={globalFilter}
        header={header}
        globalFilterFields={["titulo"]}
        //size="small"
        emptyMessage="No hay datos que mostrar"
      >
        <Column
          selectionMode="multiple"
          exportable={false}
        ></Column>
        <Column
          field="titulo"
          header="Titulo"
          sortable
          className="max-w-xs"
        ></Column>
        <Column
          field="descripcion"
          header="Descripcion"
          body={(rowData) => (
            <>
              <div
                className={`!h-20 max-w-3xl overflow-hidden line-clamp-3`}
                dangerouslySetInnerHTML={{ __html: rowData.descripcion }}
              ></div>
            </>
          )}
        ></Column>

        <Column
          body={actionsButtons}
          exportable={false}
          style={{ minWidth: "12rem" }}
        ></Column>
      </DataTable>
    </div>
  );
}
