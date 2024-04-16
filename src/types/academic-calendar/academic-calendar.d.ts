export interface IAcademicCalendar {
  id?: string;
  start: Date;
  end: Date;
  fullDay: boolean;
  title: string;
  description: string;
  color: string;
  state: boolean;
  end: Date;
  startDetail: IDetailDate;
  endDetail: IDetailDate;
  typeCalendar: TTypeCalendar[];
  rangeDates?: [Date | null, Date | null];
}

export type TTypeCalendar =
  | "Presencial"
  | "Semipresencial"
  | "Eventos"
  | "Todos";

export interface IDetailDate {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
}
