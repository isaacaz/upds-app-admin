import academicCalendarService, {
  EventsInRangeType,
} from "@/services/academicCalendarService";
import { useQuery } from "@tanstack/react-query";

export const useCalendarEventsInRange = (params: EventsInRangeType) =>
  useQuery({
    queryKey: ["events-range-calendar", params],
    queryFn: () => academicCalendarService.getEventsInRange(params),
    staleTime: 1000 * 60 * 60, // 1 hour,
  });

export const useEventsTotal = () =>
  useQuery({
    queryKey: ["total-events"],
    queryFn: academicCalendarService.getTotalEvents,
    staleTime: 1000 * 60 * 60, // 1 hour,
  });

export const useCalendarAnalytics = (date = new Date()) =>
  useQuery({
    queryKey: ["events-analitycs-calendar", date.getFullYear()],
    queryFn: () =>
      academicCalendarService.getAnalitycsByYearAndTypeCalendar(date),
    staleTime: 1000 * 60 * 60, // 1 hour,
  });
