import { useEffect, useState } from "react";
import chatService2 from "../services/chatService2";

interface HookProps {
  chatId: string;
}

export const useMessageChat = ({ chatId }: HookProps) => {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const sendMessage = async (message: string) => {
    await chatService2.insertMessage(chatId, message);
  };

  const readChat = async () => {
    try {
      await chatService2.updateStatus(chatId);
    } catch (e) {
      console.log(e);
      setIsError(true);
    }
  };

  useEffect(() => {
    let unsubscribe: any;

    const fetchData = async () => {
      if (!chatId) return;
      try {
        console.log("FETCH MESSAGES CHAT", chatId);
        setIsLoading(true);

        if (unsubscribe) {
          unsubscribe();
        }

        unsubscribe = chatService2.getMessagesChat(setData, chatId);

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
  }, [chatId]);

  useEffect(() => {
    readChat();
  }, [chatId]);

  return {
    data,
    isLoading,
    isError,
    sendMessage,
  };
};
