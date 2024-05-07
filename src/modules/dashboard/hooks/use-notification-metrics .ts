import notificationService, {
  GetAllParams,
} from "@/services/notificationService";
import { useQuery } from "@tanstack/react-query";

export const useNotificationsTotal = () =>
  useQuery({
    queryKey: ["total-notifications"],
    queryFn: notificationService.getTotalNotifications,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

export const useNotifications = (params: GetAllParams) =>
  useQuery({
    queryKey: ["notifications", params],
    queryFn: () => notificationService.getAll(params),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
