import { useEffect, useState } from "react";
import faqService from '../services/faqService';

export const useFaq = ({ firstFetch = true }) => {
    const [isLoading, setIsLoading] = useState(firstFetch);
    const [isError, setIsError] = useState(false);
    const [data, setData] = useState<any[]>([]);


    const getFaqs = async () => {
        setIsLoading(true);
        setIsError(false);
        try {
            const result = await faqService.getAll();
            setData(result);
        } catch (e) {
            setIsError(true);
            console.error("Error al obtener datos:", e);
        } finally {
            setIsLoading(false);
        }
    }

    const getFaq = async (id: any) => {
        setIsLoading(true);
        try {
            const data = await faqService.get(id + "");
            return data;
        } catch (e) {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }

    const createFaq = async (faq: any) => {
        setIsLoading(true)
        try {
            await faqService.insert(faq);
            getFaqs();
        } catch (e) {
            setIsError(true);
        } finally {
            setIsLoading(false)
        }
    }

    const updateFaq = async (faq: any) => {
        setIsLoading(true)
        try {
            await faqService.update(faq);
            getFaqs();
        } catch (e) {
            setIsError(true);
        } finally {
            setIsLoading(false)
        }
    }

    const deleteFaq = async (faq: any) => {
        try {
            await faqService.deleteDocum(faq.id + "");
            getFaqs();
        } catch (e) {
            setIsError(true);
        }
    }

    useEffect(() => {
        if (firstFetch) getFaqs()
    }, []);

    return {
        isLoading,
        isError,
        data,
        getFaqs,
        getFaq,
        createFaq,
        updateFaq,
        deleteFaq
    }
}
