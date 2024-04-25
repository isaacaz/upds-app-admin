import { useEffect, useState } from "react";
import chatService from "../services/chatService";
import { ChatUserType } from "@/modules/chat/data/schema";

type HookProps = {
  limit: number;
};
export const useChat = ({ limit }: HookProps) => {
  const [data, setData] = useState<ChatUserType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let unsubscribe: any;

    const fetchData = async () => {
      try {
        setIsLoading(true);

        if (unsubscribe) {
          unsubscribe();
        }

        unsubscribe = chatService.getChatsRealtime(setData, limit);

        setIsLoading(false);
      } catch (error: any) {
        setIsError(true);
      }
    };

    fetchData();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [limit]);

  return {
    data,
    isLoading,
    isError,
  };
};
