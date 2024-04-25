import { useRef, useState } from "react";
import {} from "@fullcalendar/core";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid"; // a plugin!
import interactionPlugin, { EventDragStopArg } from "@fullcalendar/interaction"; // needed for dayClick
import listPlugin from "@fullcalendar/list";
import multiMonthPlugin from "@fullcalendar/multimonth";

import { Button } from "primereact/button";
import {
  addHours,
  endOfDay,
  isBefore,
  isToday,
  startOfDay,
  subDays,
} from "date-fns";
import { Dialog } from "primereact/dialog";
import {
  DateSelectArg,
  DateSpanApi,
  DatesSetArg,
  EventClickArg,
  EventContentArg,
  EventDropArg,
} from "@fullcalendar/core/index.js";
import { Tooltip } from "primereact/tooltip";
import { ProgressSpinner } from "primereact/progressspinner";
import { useAcademicCalendar } from "../../hooks/useAcademicCalendar";
import {
  IAcademicCalendar,
  TTypeCalendar,
} from "../../types/academic-calendar/academic-calendar";
import ModalAcademicCalendar from "../../components/academic-calendar/ModalAcademicCalendar";
import { Card } from "primereact/card";
import { Dropdown } from "primereact/dropdown";
import { FaTrash } from "react-icons/fa";
import { Can } from "@/modules/ability/can";
import { useAbility } from "@/modules/ability/use-ability";

const tiposCalendario = ["Todos", "Presencial", "Semipresencial", "Eventos"];

const AcademicCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isDragging, setIsDragging] = useState(false);
  const [typeCalendar, setTypeCalendar] = useState<TTypeCalendar>("Todos");

  const ability = useAbility();

  const {
    academicCalendarsQuery,
    academicCalendarUpdateMutation,
    academicCalendarDeleteMutation,
  } = useAcademicCalendar({
    params: {
      typeCalendar,
      selectedDate,
    },
    query: ["academicCalendarsQuery"],
  });

  const [visibleModal, setVisibleModal] = useState(false);
  const [selectedEvento, setSelectedEvento] = useState<
    Partial<IAcademicCalendar>
  >({});

  const toggleModal = (manual?: boolean) => {
    if (!manual) setVisibleModal(!visibleModal);
    else setVisibleModal(manual);
  };

  const handleEventClick = (eventInfo: EventClickArg) => {
    const { title, id, backgroundColor, start, end } = eventInfo.event;

    const reservation = eventInfo.event.extendedProps as IAcademicCalendar;

    setSelectedEvento({
      ...reservation,
      id: id,
      title,
      color: backgroundColor,
      start: start as Date,
      end: end as Date,
    });
    toggleModal();
  };

  const handleResizeClick = async (eventInfo: any) => {
    const event = eventInfo.event;

    console.log({
      id: eventInfo.event.id,
      start: eventInfo.event.start || undefined,
      end: eventInfo.event.end || undefined,
    });

    return;
  };

  const handleDragDrop = async (eventInfo: EventDropArg) => {
    const event = eventInfo.event;

    if (!event.start || !event.end) return;

    try {
      await academicCalendarUpdateMutation.mutateAsync({
        id: event.id,
        start: event.start,
        end: event.end,
        //   startDetail: detailDate(event.start),
        //   endDetail: detailDate(event.end),
      });
    } catch {
      eventInfo.revert();
    }

    /*    const newActividad = {
      idEvento: event.extendedProps.idEvento,
      title: event.title,
      color: event.backgroundColor,
      start: parseFechaFullCalendar(event.start),
      end: parseFechaFullCalendar(
        event.end != null ? subDays(event.end, 1) : event.start
      ),
    }; */

    /*   await toast.promise(updateEvento(newActividad), {
      loading: "Guardando actividad",
      success: "Se ha guardado correctamente!",
      error: "Hubo un error al guardar :(",
    }); */
  };

  const handleSelect = (date: DateSelectArg) => {
    if (!ability.can("CREAR", "CALENDARIO")) return;

    let start;

    if (isToday(date.start)) {
      start = addHours(new Date(), 2);
    } else {
      start = startOfDay(date.start);
    }
    const end = endOfDay(subDays(date.end, 1));

    setSelectedEvento({
      start,
      end,
      color: "a6a7ad",
      state: true,
    });

    toggleModal();
  };

  const onNewEvento = () => {
    setSelectedEvento({
      state: true,
    });
    toggleModal();
  };

  const today = startOfDay(new Date());
  const isDatePast = (date: Date) => isBefore(date, today);
  const eventAllow = (event: DateSpanApi) => !isDatePast(event.start);

  const renderEvent = (eventInfo: EventContentArg) => {
    const event = eventInfo.event;

    const reservation = {
      ...eventInfo.event.extendedProps,
      id: event.id,
      color: event.backgroundColor,
      start: event.start,
      end: event.end,
      title: event.title,
    } as IAcademicCalendar;

    return (
      <>
        <Tooltip
          className="!z-[99999999] "
          target={`.event-tooltip-${eventInfo.event.id}`}
          position="top"
          autoHide={false}
          pt={{
            text: {
              className:
                "p-3 text-black  dark:text-white bg-white dark:bg-[#0b213f] shadow-xl border dark:border-[#173c70]  ",
            },
          }}
        >
          {/*  <DetailReservation reservation={reservation} /> */}
          {eventInfo.event.title}
        </Tooltip>

        <p
          className={`mr-1 p-1 w-full event-tooltip-${eventInfo.event.id} text-white !block overflow-hidden`}
          style={{
            backgroundColor: "#" + eventInfo.backgroundColor,
          }}
        >
          {" "}
          <b>{eventInfo.timeText}</b>{" "}
          <span className="max-w-[1px]"> {eventInfo.event.title}</span> -{" "}
          {eventInfo.event.extendedProps.description}
        </p>
      </>
    );
  };

  const handleDatesSet = (arg: DatesSetArg) => {
    setSelectedDate(arg.view.calendar.getDate());
  };

  const handleDragStop = async (e: EventDragStopArg) => {
    try {
      const trashEl = document.getElementById("fcTrash") as HTMLElement;
      const trashRect = trashEl?.getBoundingClientRect();

      const eventX = e.jsEvent.pageX;
      const eventY = e.jsEvent.pageY;

      if (
        eventX >= trashRect.left &&
        eventX <= trashRect.right &&
        eventY >= trashRect.top &&
        eventY <= trashRect.bottom
      ) {
        await academicCalendarDeleteMutation.mutateAsync(e.event.id);
        e.event.remove();
      }
    } catch (error: any) {
      console.log(error);
    } finally {
      setIsDragging(false);
    }
  };

  return (
    <div className="p-6">
      {visibleModal && (
        <Dialog
          blockScroll
          visible={visibleModal}
          contentClassName="w-full"
          header="Evento Academico"
          //onHide={hideDialog}
          pt={{
            root: {
              className:
                "w-[100vw] sm:w-[70vw] md:w-[50vw] lg:w[40vw] max-w-xl",
            },
          }}
          onHide={onNewEvento}
        >
          <ModalAcademicCalendar
            reservation={selectedEvento as IAcademicCalendar}
            hideDialog={toggleModal}
          />
        </Dialog>
      )}

      {/* <Dialog
        modal={false}
        visible={isDragging}
        onHide={() => setIsDragging(false)}
        position="top-left"
      >
        <div className="flex items-center justify-center ">
          <div id="fcTrash" className="bg-red-400 p-10">
            <FaTrash size={50} />
          </div>
        </div>
      </Dialog>
 */}
      <div className="flex justify-between items-center py-5 relative">
        <Can I="CREAR" a={"CALENDARIO"}>
          <Button onClick={() => toggleModal()} label="CREAR" />
        </Can>

        <span className="p-float-label">
          <Dropdown
            className="min-w-[10rem]"
            options={tiposCalendario}
            value={typeCalendar}
            onChange={(x) => setTypeCalendar(x.value)}
          />
          <label htmlFor="">Tipo Calendario</label>
        </span>

        <Can I="ELIMINAR" a="CALENDARIO">
          {isDragging && (
            <div className="absolute  left-0 right-0 flex items-center justify-center ">
              <div id="fcTrash" className="bg-blue-500 p-5 rounded-full ">
                <FaTrash size={40} color="#fff" />
              </div>
            </div>
          )}
        </Can>
      </div>

      {/*       {isDragging && (
        <div className="flex items-center justify-center ">
          <div id="fcTrash" className="bg-red-400 p-10">
            <FaTrash size={50} />
          </div>
        </div>
      )} */}

      <div>
        <FullCalendar
          // initialDate={new Date("12/12/2023")}
          plugins={[
            multiMonthPlugin,
            dayGridPlugin,
            listPlugin,
            interactionPlugin,
          ]}
          /*   validRange={{
            start: new Date(),
          }} */
          // dayCellClassNames={(s) => {
          //   return s.isPast ? "bg-red-100" : "";
          // }}
          // eventAllow={eventAllow}
          // selectAllow={eventAllow}
          initialView="dayGridMonth"
          events={academicCalendarsQuery.data}
          // showNonCurrentDates={false}
          selectable
          eventOverlap
          dayMaxEvents
          select={handleSelect}
          eventClick={handleEventClick}
          locale={"es"}
          firstDay={1}
          moreLinkText={"mas"}
          buttonText={{
            today: "Hoy",
            "all-day": "Todo el dia",
            multiMonthYear: "Año",
            dayGridMonth: "Mes",
            listMonth: "Lista",
          }}
          views={{
            multiMonthFourMonth: {
              type: "multiMonth",
              duration: { months: 12 },
            },
          }}
          headerToolbar={{
            center: "title",
            left: "dayGridMonth,listMonth",
          }}
          editable={ability.can("ACTUALIZAR", "CALENDARIO")}
          eventResizableFromStart
          eventResize={handleResizeClick}
          eventDrop={handleDragDrop}
          eventContent={renderEvent}
          datesSet={handleDatesSet}
          eventDragStop={handleDragStop}
          eventDragStart={() => setIsDragging(true)}
        />

        {academicCalendarsQuery.isLoading && (
          <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 flex items-center justify-center z-[999999]">
            <ProgressSpinner />
          </div>
        )}
      </div>
    </div>
  );
};

export default AcademicCalendar;
