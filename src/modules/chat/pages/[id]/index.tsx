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
    await sendMessage(msg);

    const messagesUsers = data.filter((msg) => msg.isSent);

    const device = messagesUsers[messagesUsers.length - 1]?.device ?? null;

    if (device) {
      cloudMessaginService
        .sendNotificationDevice({
          title: "Tienes un Nuevo Mensaje",
          body: msg.message,
          device,
          to: "/upds-responde",
          image: msg.image ? msg.image : undefined,
        })
        .catch(() => {
          toast.error(
            "ALGO SALIO MAL CON LAS NOTIFICACIONES, POR FAVOR COMUNICAR CON SOPORTE",
            {
              duration: 10000,
            }
          );
        });
    }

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
