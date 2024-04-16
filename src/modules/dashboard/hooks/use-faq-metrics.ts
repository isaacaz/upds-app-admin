import faqService from "@/services/faqService";
import { useQuery } from "@tanstack/react-query";

export const useFaqsTotal = () =>
  useQuery({
    queryKey: ["total-faqs"],
    queryFn: faqService.getTotalFaqs,
  });
