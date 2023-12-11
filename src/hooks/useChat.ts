import { useEffect, useState } from "react";
import chatService from "../services/chatService";
import { IUserChat } from "../types/chat/user-chat";

type HookProps = {
  limit: number;
};
export const useChat = ({ limit }: HookProps) => {
  const [data, setData] = useState<IUserChat[]>([]);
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
      } catch (error) {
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
