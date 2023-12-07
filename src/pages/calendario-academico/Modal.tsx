import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FaTimes, FaCheck, FaTrash } from 'react-icons/fa'
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { classNames } from 'primereact/utils';
import { ColorPicker } from 'primereact/colorpicker'
import { Calendar } from 'primereact/calendar'
import { confirmDialog, ConfirmDialog } from 'primereact/confirmdialog'
import { MultiSelect } from 'primereact/multiselect';
import { InputTextarea } from 'primereact/inputtextarea'
import { toast } from 'react-hot-toast';
import { isSameDay, addDays } from 'date-fns'


const tiposColors = {
    "Inicio de Módulo": "0082fb",
    "Conclusión del Módulo": "9e04a4",
    "Descanso Pedagógico": "f9ab0a",
    "Fecha Límite de Pago": "02950c",
    "Feriado": "df0504",
    "": "aba8a5"
}

const tiposEventos = [
    {
        label: "Inicio de Módulo",
        value: 13,
        color: "#0082fb"
    },
    {
        label: "Conclusión del Módulo",
        value: 1,
        color: "#9e04a4",
    },
    {
        label: "Descanso Pedagógico",
        value: 11,
        color: "#f9ab0a"
    },
    {
        label: "Fecha Límite de Pago",
        value: 111,
        color: "#02950c",
    },
    {
        label: "Feriado",
        value: 12,
        color: "#df0504"
    }
]

export const EventoModal = ({ open, toggleModal, evento, useCalendarioData }) => {
    const {
        control,
        handleSubmit,
        watch,
        setValue
    } = useForm({
        mode: "onChange",
        defaultValues: {
            ...evento,
            color: tiposColors[""]
        }
    });

    const onSubmit = async (data) => {
        const { title, description, tipoCalendario } = data

        const start = data.rangoFechas[0].toISOString().split('T')[0];
        let end = data.rangoFechas[0].toISOString().split('T')[0];

        if (data.rangoFechas[1] && !isSameDay(data.rangoFechas[0], data.rangoFechas[1])) {
            end = data.rangoFechas[1].toISOString().split('T')[0];
        }

        const newActividad = {
            title,
            color: "#" + data.color,
            start,
            end,
            description,
            tipoCalendario
        }


        if (!evento?.id) {
            await toast.promise(useCalendarioData.createEvento(newActividad), {
                loading: "Creando evento",
                success: 'Se ha creado correctamente!',
                error: "Hubo un error al crear :("
            })
        } else {
            newActividad.idEvento = evento.id
            await toast.promise(useCalendarioData.updateEvento(newActividad), {
                loading: "Guardando evento",
                success: 'Se ha guardado correctamente!',
                error: "Hubo un error al guardar :("
            })
        }

        toggleModal(false)
    };

    const eventoTemplate = (option) => {
        return (
            <div className="flex align-items-center justify-between">
                <div>{option.label}</div>

                <div style={{ backgroundColor: option.color, width: 20, height: 20, borderRadius: "50%" }}></div>
            </div>
        );
    };

    const onDeleteEvento = async () => {
        await toast.promise(useCalendarioData.deleteEvento(evento), {
            loading: "Eliminando evento",
            success: 'Se ha eliminado correctamente!',
            error: "Hubo un error al eliminar :("
        })

        toggleModal(false)

    }
    const confirmDelete = (evento) => {
        confirmDialog({
            message: 'Esta seguro de eliminar el evento?',
            header: 'Confirmacion',
            icon: 'pi pi-info-circle',
            acceptClassName: 'p-button-danger',
            accept: onDeleteEvento
        });

    }

    useEffect(() => {
        if (!tiposColors[watch("title")]) setValue("color", tiposColors[""])
        else setValue("color", tiposColors[watch("title")])


    }, [watch("title")])

    const ModalFooter = (
        <>
            <Button label="Cancelar" icon={<FaTimes />} className="p-button-text" severity="danger" onClick={() => toggleModal()} />
            <Button type='submit' severity='info' form="form" label="Registrar" icon={<FaCheck />} />
        </>
    );

    return (
        <Dialog visible={open} modal style={{ maxWidth: '450px', width: "100%" }} header="Nueva Actividad" className="p-fluid" footer={ModalFooter} onHide={toggleModal}>
            <ConfirmDialog />
            <form onSubmit={handleSubmit(onSubmit)} id="form" className="p-fluid">
                <p><span className='text-red-600'>( * )</span> Campos Obligatorios</p>
                <div >
                    <div className="flex-1 field">
                        <label htmlFor="title" className="p-d-block font-bold">Titulo: <span className='text-red-600'>*</span></label>
                        <Controller
                            name="title"
                            control={control}
                            rules={{ required: 'El titulo es requerido' }}
                            render={({ field, fieldState: { error } }) => (
                                <>
                                    <div className='flex items-center gap-2'>
                                        <div className='flex-1'>
                                            <Dropdown
                                                {...field}
                                                panelFooterTemplate={<small className='p-3  font-bold'>Puede ingresar cualquier otro titulo Estas son solo recomendaciones</small>}
                                                showOnFocus
                                                options={tiposEventos}
                                                editable
                                                optionValue='label'
                                                itemTemplate={eventoTemplate}
                                                placeholder="Ingresa un titulo"
                                                className={classNames({ 'p-invalid': error, "flex-1": true })}
                                            />
                                            {error ? <small className="p-error">{error.message}</small> : null}
                                        </div>

                                        <Controller
                                            name="color"
                                            control={control}
                                            rules={{ required: 'Color is required.' }}
                                            render={({ field, fieldState: { error } }) =>
                                                <>
                                                    <ColorPicker
                                                        {...field}
                                                        style={{ width: 30 }}
                                                        disabled
                                                        className={classNames({ 'p-invalid': error })} />
                                                    {error ? <small className="p-error">{error.message}</small> : null}
                                                </>
                                            }
                                        />
                                    </div>
                                </>
                            )}
                        />
                    </div>

                    {/*       <div className='w-1' style={{ height: "100%" }}>
                        <Controller
                            name="color"
                            control={control}
                            rules={{ required: 'Color is required.' }}
                            render={({ field, fieldState: { error } }) =>
                                <>
                                    <ColorPicker
                                        {...field}
                                        className={classNames({ 'p-invalid': error })} />
                                    {error ? <small className="p-error">{error.message}</small> : null}
                                </>
                            }
                        />

                    </div> */}
                </div>

                <div className="field">
                    <label htmlFor="description" className="p-d-block font-bold">Descripción:</label>
                    <Controller
                        name="description"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <>
                                <InputTextarea
                                    {...field}
                                    className={classNames({ 'p-invalid': error })}
                                />
                                {error ? <small className="p-error">{error.message}</small> : null}
                            </>
                        )}
                    />
                </div>

                {/*    <div className="field">
                    <label htmlFor="descripcion" className="p-d-block font-bold">Descripcion:</label>
                    <Controller
                        name="descripcion"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <>
                                <InputTextarea
                                    {...field}
                                    className={classNames({ 'p-invalid': error })}
                                />
                                {error ? <small className="p-error">{error.message}</small> : null}
                            </>
                        )}
                    />
                </div> */}

                <div className="field">
                    <label htmlFor="rangoFechas" className="p-d-block font-bold">Duracion de Actividad: <span className='text-red-600'>*</span></label>
                    <Controller
                        name="rangoFechas"
                        control={control}
                        rules={{ required: 'La duracion del evento es requerido' }}
                        render={({ field, fieldState: { error } }) => (
                            <>
                                <Calendar
                                    {...field}
                                    selectionMode="range"
                                    dateFormat="dd/mm/yy"
                                    readOnlyInput />

                                {error ? <small className="p-error">{error.message}</small> : null}
                            </>
                        )}
                    />
                </div>

                <div className="field">
                    <label htmlFor="tipoCalendario" className="p-d-block font-bold">Tipo de Calendario: <span className='text-red-600'>*</span></label>
                    <Controller
                        name="tipoCalendario"
                        control={control}
                        rules={{ required: 'El tipo de calendario es requerido' }}
                        render={({ field, fieldState: { error } }) => (
                            <>
                                <MultiSelect
                                    {...field}
                                    options={[
                                        { label: "Presencial", value: 1 },
                                        { label: "Semipresencial", value: 2 },
                                        { label: "Eventos", value: 3 }
                                    ]}
                                />
                                {error ? <small className="p-error">{error.message}</small> : null}
                            </>
                        )}
                    />
                </div>

                {/*      <div className="field">
                    <label htmlFor="tutor" className="p-d-block font-bold">Tutor:</label>
                     <Controller
                                name="docente"
                                control={control}
                                rules={{ required: 'El tutor es requerido' }}
                               render={({ field: { value, onChange }, fieldState: { error } }) => (
                                   <>
                                       <AutoComplete
                                           id="docente"
                                           value={value}
                                           onChange={onChange}
                                           suggestions={docentes}
                                           completeMethod={(e) => setSearchDocente(e.query)}
           
                                           field={item => `${item.nombre} ${item.apellidoPaterno} ${item.apellidoMaterno}`} // Propiedad del objeto que se mostrará en la lista de sugerencias
                                           placeholder="Busca por nombre, ci, telefono, email"
                                           className={classNames({ 'p-invalid': error })}
                                           forceSelection
                                           showEmptyMessage
                                           emptyMessage='No hay resultados'
                                       />
                                       {error ? <small className="p-error">{error.message}</small> : null}
                                   </>
                               )}
                            />
                </div> */}

                {evento?.id && <Button type='button' severity='danger' label="Eliminar" icon={<FaTrash />} onClick={confirmDelete} />}


            </form>
        </Dialog>
    )
}




