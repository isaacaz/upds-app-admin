import { useQuery } from "@tanstack/react-query";
import chatService from "../../../services/chatService";

export const useChatsTotal = () =>
  useQuery({
    queryKey: ["total-chats"],
    queryFn: chatService.getTotalChats,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

export const useChatsPending = () =>
  useQuery({
    queryKey: ["pending-chats"],
    queryFn: chatService.getPendingChats,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

export const useChatsResponseTimeAvg = () =>
  useQuery({
    queryKey: ["avg-response-time-chats"],
    queryFn: chatService.calcAvgTimeResponse,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

export const useChatActivity = (date = new Date()) =>
  useQuery({
    queryKey: ["activity-chats", date.getFullYear()],
    queryFn: () => chatService.getActivityByYear(date),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
