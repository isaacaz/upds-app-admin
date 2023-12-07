import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!
import interactionPlugin from "@fullcalendar/interaction" // needed for dayClick
import listPlugin from '@fullcalendar/list';
import multiMonthPlugin from '@fullcalendar/multimonth'

import { Card } from 'primereact/card'
import { useEffect, useMemo, useState } from 'react'
import { useCalendario } from '../../hooks'
import { Spinner } from '../../components'
import { EventoModal } from './Modal'
import { subDays } from 'date-fns'
import { parseFechaFullCalendar } from '../../helpers'
import toast from 'react-hot-toast'
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { isSameDay } from 'date-fns'

const tiposCalendario = [
    { label: "Todos", value: 0 },
    { label: "Presencial", value: 1 },
    { label: "Semipresencial", value: 2 },
    { label: "Eventos", value: 3 }
]

const CalendarioAcademico = () => {
    const useCalendarioData = useCalendario({
        gestion: 2023,
        tipo: "Presencial"
    })

    const { data, isLoading, updateEvento, getData } = useCalendarioData

    const [filtro, setFiltro] = useState(0)
    const [visibleModal, setVisibleModal] = useState(false)
    const [selectedEvento, setSelectedEvento] = useState()

    const [eventos, setEventos] = useState(data)

    const filteredEventos = useMemo(() => {
        if (filtro == 0) return data
        const filterData = data.filter(x => x.tipoCalendario.includes(filtro))
        return filterData
    }, [data, filtro])

    const toggleModal = (manual) => {
        if (!manual) setVisibleModal(!visibleModal)
        else setVisibleModal(manual)
    }

    const handleEventClick = (eventInfo) => {
        const event = eventInfo.event;

        setSelectedEvento({
            id: event.extendedProps.idEvento,
            description: event.extendedProps.description || "",
            tipoCalendario: event.extendedProps.tipoCalendario || [],
            title: event.title,
            rangoFechas: [event.start, event.end ? subDays(event.end, 1) : null]
        })
        toggleModal()
    };

    const handleResizeClick = async (eventInfo) => {
        const event = eventInfo.event;

        const newActividad = {
            idEvento: event.extendedProps.idEvento,
            title: event.title,
            color: event.backgroundColor,
            start: parseFechaFullCalendar(event.start),
            end: parseFechaFullCalendar(event.end != null ? subDays(event.end, 1) : event.start)
        }

        await toast.promise(updateEvento(newActividad), {
            loading: "Guardando actividad",
            success: 'Se ha guardado correctamente!',
            error: "Hubo un error al guardar :("
        })
    };

    const handleDragDrop = async (eventInfo) => {
        const event = eventInfo.event;
        const newActividad = {
            idEvento: event.extendedProps.idEvento,
            title: event.title,
            color: event.backgroundColor,
            start: parseFechaFullCalendar(event.start),
            end: parseFechaFullCalendar(event.end != null ? subDays(event.end, 1) : event.start)
        }

        await toast.promise(updateEvento(newActividad), {
            loading: "Guardando actividad",
            success: 'Se ha guardado correctamente!',
            error: "Hubo un error al guardar :("
        })
    };

    const handleSelect = (date) => {
        const start = date.start
        const end = subDays(date.end, 1)
        setSelectedEvento({
            rangoFechas: [date.start, isSameDay(start, end) ? null : end]
        })
        toggleModal()
    }

    const onNewEvento = () => {
        setSelectedEvento({})
        toggleModal()
    }

    const HeaderCalendar = () => {
        return <div className='flex items-center justify-between p-5'>
            <Dropdown options={tiposCalendario} value={filtro} onChange={(x) => setFiltro(x.value)} />
            <Button label='Nuevo Evento' severity='success' onClick={onNewEvento} />
        </div>
    }

    useEffect(() => {
        getData()
    }, [])
    return (
        <>
            {visibleModal && <EventoModal useCalendarioData={useCalendarioData} eventos={eventos} setEventos={setEventos} open={visibleModal} toggleModal={toggleModal} evento={selectedEvento} />}

            {isLoading ?
                <Spinner />
                :
                <Card header={<HeaderCalendar />}>
                    <FullCalendar
                        plugins={[multiMonthPlugin, dayGridPlugin, listPlugin, interactionPlugin]}
                        initialView="dayGridMonth"
                        events={filteredEventos}
                        selectable
                        select={handleSelect}
                        eventClick={handleEventClick}
                        locale={"es"}
                        firstDay={1}
                        buttonText={{
                            today: "Hoy",
                            "all-day": "Todo el dia",
                            multiMonthYear: 'Año',
                            dayGridMonth: 'Mes',
                            listMonth: 'Lista'
                        }}
                        views={{
                            multiMonthFourMonth: {
                                type: 'multiMonth',
                                duration: { months: 12 }
                            }
                        }}
                        headerToolbar={{ center: "title", left: "multiMonthYear,dayGridMonth,listMonth" }}
                        editable
                        eventResizableFromStart
                        eventResize={handleResizeClick}
                        eventDrop={handleDragDrop}
                        eventContent={renderEventContent}
                    />
                </Card>}
        </>
    )
}

function renderEventContent(eventInfo) {
    const isLista = eventInfo.view.type.startsWith("list")

    return (
        <>
            <p className={`${isLista ? "" : "text-white"}`}>{eventInfo.event.title}</p>
        </>
    )
}

export default CalendarioAcademico