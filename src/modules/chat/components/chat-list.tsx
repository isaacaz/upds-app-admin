import { useEffect, useRef, useState } from "react";
import ChatBottombar from "./chat-bottombar";
import { ChatUserType, MessageType } from "../data/schema";
import ChatMessage from "./chat-message";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { DropZoneFile } from "@/components/announcement/ModalAnnouncement";
import { cn } from "@/lib/utils";
import { Files, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Can } from "@/modules/ability/can";

interface ChatListProps {
  messages?: MessageType[];
  selectedUser: ChatUserType;
  onSendMessage: (newMessage: MessageType) => void;
  isMobile: boolean;
}

export function ChatList({
  messages,
  selectedUser,
  onSendMessage,
  isMobile,
}: ChatListProps) {
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [files, setFiles] = useState<DropZoneFile[]>([]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: {
      "image/*": [],
    },
    noClick: true,
    maxSize: 300000 * 10,
    onDropRejected: (rejectedFiles) => {
      rejectedFiles.map((file) =>
        toast.error(
          `El archivo: ${file.file.name} no es valido. Verifica que sea una imagen y el tamaño no sobrepase los 3MB`
        )
      );
    },
    maxFiles: 1,
    multiple: false,
    onDrop: (acceptedFiles) => {
      setFiles(
        //@ts-ignore
        acceptedFiles.map((file) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        )
      );
    },
  });

  const clearFiles = () => {
    setFiles([]);
  };

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      className="w-full overflow-y-auto overflow-x-hidden h-full flex flex-col relative"
      {...getRootProps({})}
    >
      <input {...getInputProps()} />

      <div
        ref={messagesContainerRef}
        className={cn([
          "w-full overflow-y-auto overflow-x-hidden h-full flex flex-col relative",
          !!files.length && "hidden",
        ])}
      >
        <>
          {messages?.map((message, index) => (
            <ChatMessage
              key={index}
              message={message}
              selectedUser={selectedUser}
            />
          ))}
        </>
      </div>

      {!!files.length && (
        <div className="w-full overflow-y-auto overflow-x-hidden h-full flex flex-col relative items-center justify-center">
          <img
            src={files[0]?.preview}
            alt="preview"
            className="w-1/2 h-1/2 object-contain"
          />

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full absolute top-3 right-3"
            onClick={() => setFiles([])}
          >
            <X />
          </Button>
        </div>
      )}

      <Can I="RESPONDER" a="CHAT">
        <ChatBottombar
          onSendMessage={onSendMessage}
          isMobile={isMobile}
          openImageSelecter={open}
          selectedImage={files[0]}
          clearFiles={clearFiles}
        />
      </Can>

      <div
        className={cn([
          " inset-0 bg-black/80 transition-all duration-500 h-0 grid place-content-center overflow-hidden",
          {
            "absolute bg-black/40 h-auto": isDragActive,
          },
        ])}
      >
        <div className="animate-bounce ">
          <p className="text-xl text-gray-50 text-center">
            Arrastra los archivos aqui
          </p>
          <Files size={50} className="mx-auto text-white" />
        </div>
        C
      </div>
    </div>
  );
}
