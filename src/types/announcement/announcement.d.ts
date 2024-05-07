import { TUploadFile } from "../storage/storage";

export interface IAnnouncement {
  id?: string;
  title: string;
  description: string;
  category: string;
  date: Date;
  dateLimit?: Date;
  like: number;
  priority: boolean;
  superpriority: boolean;
  moreInfoUrl: string;
  image: TUploadFile;
  images: TUploadFile[];
  filename: string;
  state: boolean;
}

/* 
export interface IDetailDate {
    year: number;
    month: number;
    day: number;
    hours: number;
    minutes: number;
    seconds: number
}

interface IStatusReservation2 {
    id: number;
    name: "Rechazado" | "Aprobado" | "Pendiente"
}

type IStatusReservation = "Rechazado" | "Aprobado" | "Pendiente" */
