import { endOfWeek, startOfWeek } from "date-fns";
import {
  useCalendarEventsInRange,
  useEventsTotal,
} from "../hooks/use-calendar-metrics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarDays } from "lucide-react";

const TotalEvents = () => {
  const eventsQuery = useEventsTotal();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Eventos</CardTitle>
        <CalendarDays />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{eventsQuery.data}</div>
        {/*  <p className="text-xs text-muted-foreground">
          +50% desde el ultimo mes
        </p> */}
      </CardContent>
    </Card>
  );
};

const EventsOfWeek = () => {
  const nowDate = new Date();
  const start = startOfWeek(nowDate);
  const end = endOfWeek(nowDate);

  const calendarEventsQuery = useCalendarEventsInRange({
    start,
    end,
  });

  if (calendarEventsQuery.isPending) return <div>...</div>;
  if (calendarEventsQuery.isLoading) return <div>Cargando...</div>;
  if (calendarEventsQuery.isError)
    return <div>Error: {calendarEventsQuery.error.message}</div>;
  if (!calendarEventsQuery.data) return <div>No hay datos</div>;

  return (
    <ScrollArea className="">
      <div className="space-y-6 max-h-80 mr-4 ">
        {calendarEventsQuery.data.map((event) => {
          const dateEvent = event.start.toLocaleDateString("es-ES", {
            year: "2-digit",
            month: "2-digit",
            day: "2-digit",
          });

          return (
            <div className="flex items-center relative" key={event.id}>
              <div
                className="w-1 h-1 rounded-full "
                style={{
                  backgroundColor: "#" + event.color,
                }}
              ></div>

              <div className="space-y-1 ml-3">
                <p className="text-sm font-medium leading-none">
                  {event.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {event.typeCalendar.join(",")}
                </p>
              </div>

              <div className="ml-auto font-medium text-sm">{dateEvent}</div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
};

export { TotalEvents, EventsOfWeek };
