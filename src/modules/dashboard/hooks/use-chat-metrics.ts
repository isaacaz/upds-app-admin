import { useQuery } from "@tanstack/react-query";
import chatService from "../../../services/chatService";

export const useChatsTotal = () =>
  useQuery({
    queryKey: ["total-chats"],
    queryFn: chatService.getTotalChats,
  });

export const useChatsPending = () =>
  useQuery({
    queryKey: ["pending-chats"],
    queryFn: chatService.getPendingChats,
  });

export const useChatsResponseTimeAvg = () =>
  useQuery({
    queryKey: ["avg-response-time-chats"],
    queryFn: chatService.calcAvgTimeResponse,
  });

export const useChatActivity = (date = new Date()) =>
  useQuery({
    queryKey: ["activity-chats", date.getFullYear()],
    queryFn: () => chatService.getActivityByYear(date),
  });
