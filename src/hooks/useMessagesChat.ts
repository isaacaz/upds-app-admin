import { useEffect, useState } from "react";
import chatService from "../services/chatService";
import { MessageType } from "../modules/chat/data/schema";

interface HookProps {
  chatId: string;
}

export const useMessageChat = ({ chatId }: HookProps) => {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const sendMessage = async (message: MessageType) => {
    await chatService.insertMessage(chatId, message);
  };

  const readChat = async () => {
    try {
      await chatService.updateStatus(chatId);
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
        setIsLoading(true);

        if (unsubscribe) {
          unsubscribe();
        }

        unsubscribe = chatService.getMessagesChat(setData, chatId);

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
