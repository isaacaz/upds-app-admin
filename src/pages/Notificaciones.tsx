import React, { useState, useEffect, useRef } from 'react';
import { FilterMatchMode } from 'primereact/api';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Tag } from 'primereact/tag';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';

import notificacionService from '../services/notificacionService';
import { getToken } from 'firebase/messaging';
import { enviarNotificacion } from '../services';
import { InputTextarea } from 'primereact/inputtextarea';

const Notificaciones = () => {
    const toast = useRef(null);
    const [titulo, setTitulo] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [notificaciones, setNotificaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const [valorFiltroGlobal, setValorFiltroGlobal] = useState('');
    const [tipos] = useState(['otros', 'noticias', 'eventos']);
    const [filtros, setFiltros] = useState({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        titulo: { value: null, matchMode: FilterMatchMode.CONTAINS },
        fecha: { value: null, matchMode: FilterMatchMode.CONTAINS },
        tipo: { value: null, matchMode: FilterMatchMode.CONTAINS },
        mensaje: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const [visibleModal, setVisibleModal] = useState(false);

    useEffect(() => {
        const getConsultas = async () => {
            try {
                const data = await notificacionService.getAllData();
                setNotificaciones(data);
                setLoading(false);
            }
            catch (err) { console.log(err); }
        }
        getConsultas();
    }, []);

    const filtroGlobal = (e) => {
        const value = e.target.value;
        let _filters = { ...filtros };
        _filters['global'].value = value;
        setFiltros(_filters);
        setValorFiltroGlobal(value);
    };

    const renderHeader = () => {
        return (
            <div className='flex justify-end'>
                <span className="p-input-icon-left">
                    <i className="pi pi-search" />
                    <InputText value={valorFiltroGlobal} onChange={filtroGlobal} placeholder="Busqueda Global" />
                </span>
            </div>
        );
    };

    const AccionesBotones = (data) => {
        const reenviarNotificacion = async () => {
            console.log(data)
            enviarNotificacion({
                title: data.titulo,
                body: data.mensaje,
                to: data?.to || ""
            })
        };
        return (
            <React.Fragment>
                <Button
                    text
                    icon="pi pi-send"
                    rounded
                    outlined
                    onClick={reenviarNotificacion}
                    severity="warning"
                    label='Reenviar'
                />
            </React.Fragment>
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoadingSubmit(true);
        let obj = {
            mensaje: mensaje,
            titulo: titulo,
            fecha: new Date(),
            tipo: "eventos",
        }
        const res = await notificacionService.setData(obj);
        if (res.length > 0) {
            // let _consultas = consultas.filter((val) => val.id !== consulta.id);
            // setConsultas(_consultas);
            enviarNotificacion({
                title: obj.titulo,
                body: obj.mensaje,
                to: obj?.to || ""
            })
            //  toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Notificacion enviada correctamente.' });
            let _notificaciones = [...notificaciones];
            obj.id = res;
            _notificaciones.push(obj);
            setNotificaciones(_notificaciones);
            setLoadingSubmit(false);
            limpiar();
        } else {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Lo sentimos, hubo un problema al enviar la Notificacion.' });
            setLoadingSubmit(false);
        }
    }

    const tipoListaPlantilla = (option) => {
        return <Tag value={option} />;
    };
    const filtroListaTipo = (options) => {
        return (
            <Dropdown value={options.value} options={tipos} onChange={(e) => options.filterApplyCallback(e.value)} itemTemplate={tipoListaPlantilla} placeholder="Todos" className="p-column-filter" showClear style={{ minWidth: '2rem' }} />
        );
    };



    const limpiar = () => {
        setTitulo('');
        setMensaje('');
    }

    return <>
        <Dialog header="Nueva Notificacion" visible={visibleModal} style={{ maxWidth: "30rem" }} className='w-full' onHide={() => setVisibleModal(false)}>
            <form className="space-y-6" action="#" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email" className="block mb-2 text-sm font-medium ">Titulo</label>
                    <InputText className='w-full' name="titulo" id="titulo" value={titulo} onChange={(e) => { setTitulo(e.target.value) }} maxLength={40} autoComplete='off' />


                    {titulo && <small >{titulo.length}/40</small>}
                </div>
                <div>
                    <label htmlFor="password" className="block mb-2 text-sm font-medium e">Mensaje</label>
                    <InputTextarea className='w-full' rows={4} value={mensaje} onChange={(e) => { setMensaje(e.target.value) }} maxLength={350} />
                    {mensaje && <small >{mensaje.length}/350</small>}
                </div>
                <div className='flex justify-between'>
                    <Button
                        icon="pi pi-send"
                        severity="success"
                        label='Enviar'
                        loading={loadingSubmit}
                    />
                    <Button
                        type='button'
                        text
                        icon="pi pi-refresh"
                        severity="danger"
                        rounded
                        label='Limpiar formulario'
                        onClick={limpiar}
                        loading={loadingSubmit}
                        style={{ fontSize: '12px' }}
                    />
                </div>
            </form>
        </Dialog>

        <div className='card block m-auto'>
            <div className='grid md:grid-cols-12 md:gap-3 w-full'>

                <Button label="Nueva Notificacion" icon="pi pi-external-link" onClick={() => setVisibleModal(true)} />
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg w-full">
                    <DataTable
                        size="small"
                        value={notificaciones}
                        paginator
                        rows={10}
                        dataKey="id"
                        loading={loading}
                        rowsPerPageOptions={[2, 5, 10, 25, 50]}
                        header={renderHeader}
                        filters={filtros}
                        filterDisplay="row"
                        globalFilterFields={['titulo', 'fecha', 'tipo', 'mensaje']}
                        emptyMessage="Sin Datos."
                        className='w-full'
                        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                        currentPageReportTemplate="Viendo {first} a {last} de {totalRecords} Consultas"
                    >
                        <Column
                            header="Acciones"
                            body={AccionesBotones}
                            headerStyle={{ width: '1rem' }}
                            align={'center'}
                        />
                        <Column
                            header="Titulo"
                            field='titulo'
                            sortable
                            filter
                            filterPlaceholder='Buscar Titulo'
                            filterType=''
                            align={'center'}
                            style={{ minWidth: '10rem', maxWidth: "13rem" }}
                            bodyClassName={'whitespace-nowrap overflow-hidden text-ellipsis hover:whitespace-normal'}
                        />
                        <Column
                            field="mensaje"
                            header="Mensaje"
                            sortable
                            filter
                            filterPlaceholder='Buscar Mensaje'
                            style={{ minWidth: '10rem', maxWidth: "15rem" }}
                            bodyClassName={'whitespace-nowrap overflow-hidden text-ellipsis hover:whitespace-normal'}
                            filterType=''
                            align={'center'}

                        />

                        <Column
                            field="fecha"
                            header="Fecha"
                            body={(rowData) => {
                                return <span>{new Date(rowData.fecha).toLocaleDateString("es-Es", {
                                    hour: "2-digit",
                                    minute: "2-digit"
                                })}</span>;
                            }}
                            sortable
                            filter
                            filterPlaceholder="Buscar Fecha"
                            filterType=''
                            style={{ minWidth: '10rem', maxWidth: "14rem" }}
                            align={'center'}

                        />
                        {/*    <Column
                                field="tipo"
                                header="Tipo"
                                sortable
                                filter
                                filterElement={filtroListaTipo}
                                // filterPlaceholder="Buscar por Tipo"
                                filterType=''
                                style={{ minWidth: '11rem', maxWidth: "15rem" }}
                                align={'center'}
                            />
 */}
                    </DataTable>
                </div>
            </div>
        </div>
    </>
}
export default Notificaciones