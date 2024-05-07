import { endOfMonth, endOfWeek, startOfMonth, startOfWeek } from "date-fns";
import {
  useCalendarEventsInRange,
  useEventsTotal,
} from "../hooks/use-calendar-metrics";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HTMLProps, useState } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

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
  if (!calendarEventsQuery.data) return <div>No hay eventos</div>;

  return (
    <ScrollArea className="">
      <div className="space-y-6 max-h-80 mr-4 ">
        {calendarEventsQuery.data.map((event) => {
          const dateEvent = event.start?.toLocaleDateString("es-ES", {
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

type EventListProps = {
  start: Date;
  end: Date;
};

const EventList: React.FC<EventListProps> = ({ start, end }) => {
  const calendarEventsQuery = useCalendarEventsInRange({
    start,
    end,
  });

  if (calendarEventsQuery.isPending) return <EventSkeleton />;
  if (calendarEventsQuery.isLoading) return <EventSkeleton />;
  if (calendarEventsQuery.isError)
    return <div>Error: {calendarEventsQuery?.error?.message}</div>;
  if (!calendarEventsQuery.isLoading && !calendarEventsQuery.data?.length)
    return <div>No hay eventos</div>;

  return (
    <ScrollArea className="">
      <div className="space-y-6 max-h-80 mr-4 ">
        {calendarEventsQuery.data.map((event) => {
          const dateEvent = event.start?.toLocaleDateString("es-ES", {
            year: "2-digit",
            month: "2-digit",
            day: "2-digit",
          });

          const isPast = event.start < new Date();

          return (
            <div
              className={cn([
                "flex items-center relative  ",
                isPast && " opacity-60 ",
              ])}
              key={event.id}
            >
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

              <div
                className={cn([
                  "ml-auto font-medium text-sm",
                  isPast && " line-through ",
                ])}
              >
                {dateEvent}
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
};

type RangeEvent = "Day" | "Month" | "Week";

type EventsOfRangeProps = HTMLProps<HTMLDivElement>;

const EventsOfRange: React.FC<EventsOfRangeProps> = (props) => {
  const { className, ...rest } = props;

  const [selectedRange, setSelectedRange] = useState<RangeEvent>("Week");

  const ranges = {
    Day: {
      start: new Date(),
      end: new Date(),
    },
    Week: {
      start: startOfWeek(new Date()),
      end: endOfWeek(new Date()),
    },
    Month: {
      start: startOfMonth(new Date()),
      end: endOfMonth(new Date()),
    },
  };

  return (
    <Card className={cn(["w-full", className])}>
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>Proximos Eventos</CardTitle>

        <Select
          value={selectedRange}
          onValueChange={(val: RangeEvent) => setSelectedRange(val)}
        >
          <SelectTrigger className="max-w-[8rem]">
            <SelectValue placeholder="Rango" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={"Day"}>Día</SelectItem>
            <SelectItem value={"Week"}>Semana</SelectItem>
            <SelectItem value={"Month"}>Mes</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="w-full">
        <EventList {...ranges[selectedRange]} />
      </CardContent>
      <CardFooter className="flex justify-end">
        <Link to="/calendario-academico">
          <Button variant="outline">Ver Todos</Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

const EventSkeleton = () => {
  return (
    <div className={cn(["flex items-center relative  "])}>
      <div className="w-1 h-1 rounded-full bg-primary"></div>

      <div className="space-y-2 ml-3">
        <Skeleton className="w-32 md:w-52 h-3" />
        <Skeleton className="w-20 h-3" />
      </div>

      <div className={cn(["ml-auto "])}>
        <Skeleton className="w-20 h-3" />
      </div>
    </div>
  );
};
export { TotalEvents, EventsOfWeek, EventsOfRange };
