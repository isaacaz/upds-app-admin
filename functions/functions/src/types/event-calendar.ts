export type EventCalendar = {
  id?: string;
  start: Date;
  end: Date;
  startDetail: DetailDate;
  endDetail: DetailDate;
  fullDay: boolean;
  title: string;
  description: string;
  color: string;
  state: boolean;
  typeCalendar: TypeCalendar[];
  rangeDates?: [Date | null, Date | null];
};

export type TypeCalendar =
  | "Presencial"
  | "Semipresencial"
  | "Eventos"
  | "Todos";

export type DetailDate = {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
};
