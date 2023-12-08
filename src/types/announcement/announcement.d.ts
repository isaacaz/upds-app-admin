import { IArea } from "../common-area/common-area";
import { IUserAccount } from "../user";

export interface IAnnouncement {
    id?: string;
    category: string;
    date: Date;
    like: number;
    pie: string;
    priority: boolean;
    superpriority: boolean;
    title: string;
    description: string;
    moreInfoUrl: string;
    image: string;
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