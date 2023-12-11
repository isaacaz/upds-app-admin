import { TTypeCalendar } from "../types/academic-calendar/academic-calendar";

export const typeEvents = [
  {
    label: "Inicio de Módulo",
    value: 13,
    color: "#0082fb",
  },
  {
    label: "Conclusión del Módulo",
    value: 1,
    color: "#9e04a4",
  },
  {
    label: "Descanso Pedagógico",
    value: 11,
    color: "#f9ab0a",
  },
  {
    label: "Fecha Límite de Pago",
    value: 111,
    color: "#02950c",
  },
  {
    label: "Feriado",
    value: 12,
    color: "#df0504",
  },
];

export const typeEventsColors: { [key: string]: string } = {
  "Inicio de Módulo": "0082fb",
  "Conclusión del Módulo": "9e04a4",
  "Descanso Pedagógico": "f9ab0a",
  "Fecha Límite de Pago": "02950c",
  Feriado: "df0504",
  "": "aba8a5",
};
export const typesCalendar: TTypeCalendar[] = [
  "Eventos",
  "Presencial",
  "Semipresencial",
];
