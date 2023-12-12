import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import academicCalendarService from "../services/academicCalendarService";
import {
  IAcademicCalendar,
  TTypeCalendar,
} from "../types/academic-calendar/academic-calendar";

type QueryType = "academicCalendarsQuery" | "academicCalendarQuery";

type Props = {
  id?: string;
  params?: {
    typeCalendar?: TTypeCalendar;
    selectedDate?: Date;
  };
  query: QueryType[];
};

const defaultProps: Props = {
  params: {
    selectedDate: new Date(),
    typeCalendar: "Presencial",
  },
  query: [],
};

export const useAcademicCalendar = ({
  id = undefined,
  params,
  query,
}: Props = defaultProps) => {
  const client = useQueryClient();

  const academicCalendarsQuery = useQuery({
    queryKey: [
      "academic-calendars",
      params?.typeCalendar,
      params?.selectedDate?.getFullYear(),
      params?.selectedDate?.getMonth(),
    ],
    queryFn: () => academicCalendarService.getAllDataQuery(params),
    //staleTime: 1000 * 60 * 60,
    enabled: query.includes("academicCalendarsQuery"),
  });

  const academicCalendarQuery = useQuery({
    queryKey: ["academic-calendars", id],
    queryFn: () => academicCalendarService.getData(id || ""),
    enabled: !!id,
  });

  const academicCalendarCreateMutation = useMutation({
    mutationFn: async (data: IAcademicCalendar) => {
      try {
        return await toast.promise(academicCalendarService.insertData(data), {
          loading: "Creando reserva....",
          error: (e: any) =>
            //  firebaseError[e.message] ||
            e.message || "Hubo un error al crear la reserva",
          success: "Reserva creada con éxito",
        });
      } catch (e: any) {
        throw new Error(
          //firebaseError[e.message] ||
          e.message || "Hubo un error al crear la reserva"
        );
      }
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["academic-calendars"],
      });
    },
    onError: (e: any) => {
      console.log(e.message);
    },
  });

  const academicCalendarUpdateMutation = useMutation({
    mutationFn: (data: Partial<IAcademicCalendar>) => {
      return toast.promise(academicCalendarService.updateData(data), {
        loading: "Actualizando reserva....",
        error: (e: any) =>
          e.message || "Hubo un error al actualizar la reserva",
        success: "Reserva actualizada con éxito",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["academic-calendars"],
      });
    },
    onError: (error: any) => {
      console.log(error.message, "ERROR UPDATE");
      return error.message;
    },
  });

  const academicCalendarDeleteMutation = useMutation({
    mutationFn: (id: string) => {
      return toast.promise(academicCalendarService.deleteData(id), {
        loading: "Eliminando reserva....",
        error: "Hubo un error al eliminar la reserva",
        success: "Reserva eliminada con éxito",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["academic-calendars"],
      });
    },
    onError: (error: any) => {
      console.log(error);
    },
  });

  return {
    academicCalendarsQuery,
    academicCalendarQuery,
    academicCalendarCreateMutation,
    academicCalendarUpdateMutation,
    academicCalendarDeleteMutation,
  };
};
