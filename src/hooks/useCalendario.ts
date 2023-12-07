import { useEffect, useState } from "react";
import calendarioService from '../services/calendarioService'; // Asegúrate de importar el servicio de calendario correcto

export const useCalendario = (gestion) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const [data, setData] = useState([]);

    const getData = async () => {
        setIsLoading(true);
        try {
            const data = await calendarioService.getAllEventos(gestion);
            setData(data);
        } catch (e) {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }

    const getEvento = async (id) => {
        setIsLoading(true);
        try {
            const data = await calendarioService.getEvento(gestion, id + "");
            return data;
        } catch (e) {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }

    const createEvento = async (evento) => {
        try {
            await calendarioService.insertEvento(gestion, evento);
            getData();
        } catch (e) {
            setIsError(true);
        }
    }

    const updateEvento = async (evento) => {
        try {
            await calendarioService.updateEvento(gestion, evento);
            getData();
        } catch (e) {
            setIsError(true);
        }
    }

    const deleteEvento = async (evento) => {
        try {
            await calendarioService.deleteEvento(gestion, evento.id + "");
            getData();
        } catch (e) {
            setIsError(true);
        }
    }



    return {
        isLoading,
        isError,
        data,
        getData,
        getEvento,
        createEvento,
        deleteEvento,
        updateEvento
    }
}
