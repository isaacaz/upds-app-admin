import { useState } from "react";
import { Chat } from "../../components/chat";
import { useParams } from "react-router-dom";
import { useMessageChat } from "@/hooks/useMessagesChat";
import cloudMessaginService from "@/services/cloudMessaginService";
import toast from "react-hot-toast";
import { useChatStore } from "../../store/use-chat-store";
import { MessageType } from "../../data/schema";

const ChatDetail = () => {
  const { id } = useParams();

  const { data, sendMessage, isError } = useMessageChat({
    chatId: id || "",
  });

  const { selectedUser } = useChatStore();

  const [isMobile, setIsMobile] = useState(false);

  const onSendMessage = async (msg: MessageType) => {
    console.log("🚀 ~ onSendMessage ~ msg:", msg);
    //await sendMessage(message);

    /*  const messagesUsers = data.filter((msg) => msg.isSent);

    cloudMessaginService
      .sendNotificationDevice({
        title: "Nuevo Mensaje",
        body: message,
        device: messagesUsers[messagesUsers.length - 1].device,
        to: "/upds-responde",
      })
      .catch(() => {
        toast.error(
          "ALGO SALIO MAL CON LAS NOTIFICACIONES, POR FAVOR COMUNICAR CON SOPORTE",
          {
            duration: 10000,
          }
        );
      });

    setMessage(""); */
    //scrollToBottom();
  };

  if (!selectedUser) return null;

  if (isError)
    return (
      <p className="grid place-content-center h-full p-10">
        El chat seleccionado no existe
      </p>
    );

  return (
    <Chat
      messages={data}
      selectedUser={selectedUser}
      isMobile={isMobile}
      onSendMessage={onSendMessage}
    />
  );
};
export default ChatDetail;
