import annoucementService from "@/services/annoucementService";
import { useQuery } from "@tanstack/react-query";

export const useAnnouncementsTotal = () =>
  useQuery({
    queryKey: ["total-announcements"],
    queryFn: annoucementService.getTotalAnnouncements,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
