import { useEffect, useState } from "react";
import chatService2 from "../services/chatService2";
import { IUserChat } from "../types/chat/user-chat";

export const useChat = () => {
  const [data, setData] = useState<IUserChat[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let unsubscribe: any;

    const fetchData = async () => {
      try {
        console.log("FETCH USERS");
        setIsLoading(true);

        unsubscribe = chatService2.getChatsRealtime(setData, 10);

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
  }, []);

  return {
    data,
    isLoading,
    isError,
  };
};
