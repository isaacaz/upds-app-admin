import { Button } from "primereact/button";
import { InputTextarea } from "primereact/inputtextarea";
import { ScrollPanel } from "primereact/scrollpanel";
import { BiSend } from "react-icons/bi";
import { Navigate, useParams } from "react-router-dom";
import { useMessageChat } from "../../hooks/useMessagesChat";
import { KeyboardEvent, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import cloudMessaginService from "../../services/cloudMessaginService";
import toast from "react-hot-toast";

const ChatId = () => {
  const { id } = useParams();

  const { data, sendMessage, isError } = useMessageChat({
    chatId: id || "",
  });

  const finMensajesRef = useRef<HTMLDivElement>(null);

  const [message, setMessage] = useState("");
  const testRef = useRef<any>(null);

  useEffect(() => {
    const loadMensajes = async () => {
      //       await getMensajesChat(chatId, setMensajes);
      //       await updateStatusRead(chatId);
    };

    loadMensajes();
  }, []);

  const scrollToBottom = () => {
    finMensajesRef?.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
      inline: "nearest",
    });
  };

  const onSend = async () => {
    await sendMessage(message);

    const messagesUsers = data.filter((msg) => msg.isSent);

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

    setMessage("");
    scrollToBottom();
  };

  useEffect(() => {
    scrollToBottom();
  }, [data]);

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter") {
      onSend();
    }
  };

  if (!id) return <Navigate to="/chats" />;

  if (isError)
    return (
      <p className="grid place-content-center h-full p-10">
        El chat seleccionado no existe
      </p>
    );
  return (
    <div>
      <ScrollPanel
        ref={testRef}
        style={{ height: "calc(100vh - 250px)" }}
        className="custombar1"
      >
        <div ref={finMensajesRef}>
          <div className="flex-col flex  gap-1 p-4">
            {data.map((msg) => (
              <div
                className={`${!msg.isSent ? "flex justify-end" : ""}`}
                key={msg.id}
              >
                <p
                  style={{ maxWidth: "500px" }}
                  /* 
                  {`w-fit bg-blue-300 p-3 rounded-xl ${
                    msg.isSent ? "flex justify-end bg-red-100" : ""
                  }`
                  */
                  className={clsx([
                    "w-fit  p-3 rounded-xl",
                    {
                      "flex justify-end bg-red-100 dark:bg-red-400 ":
                        msg.isSent,
                      "bg-blue-300 dark:bg-blue-500": !msg.isSent,
                    },
                  ])}
                >
                  {msg.message}
                </p>
              </div>
            ))}
            {/*   <div className="flex justify-end">
                    HOLA MUNDO
                </div>
    
                <div className="">
                    HOLA MUNDO
                </div> */}
          </div>
        </div>
      </ScrollPanel>

      <div className="flex flex-row gap-2 items-center">
        <InputTextarea
          autoResize
          rows={2}
          placeholder="Escribe el texto aqui"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full"
          onKeyDown={handleKeyDown}
        />

        <div>
          <Button onClick={() => onSend()}>
            <BiSend size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};
export default ChatId;
