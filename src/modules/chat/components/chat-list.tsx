import { cn } from "@/lib/utils";
import React, { useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ChatBottombar from "./chat-bottombar";
import { ChatUserType, MessageType } from "../data/schema";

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

  React.useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="w-full overflow-y-auto overflow-x-hidden h-full flex flex-col">
      <div
        ref={messagesContainerRef}
        className="w-full overflow-y-auto overflow-x-hidden h-full flex flex-col"
      >
        <>
          {messages?.map((message, index) => (
            <div
              key={index}
              className={cn(
                "flex flex-col gap-2 p-4 whitespace-pre-wrap",
                !message.isSent ? "items-end" : "items-start"
              )}
            >
              <div className="flex gap-3 items-center">
                {message.isSent && (
                  <Avatar className="flex justify-center items-center">
                    <AvatarFallback>{selectedUser.uname[0]}</AvatarFallback>
                  </Avatar>
                )}
                <span className=" bg-accent p-3 rounded-md max-w-xs">
                  {message.message}
                </span>

                {!message.isSent && (
                  <Avatar className="flex justify-center items-center">
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                )}
              </div>
            </div>
          ))}
        </>
      </div>

      <ChatBottombar onSendMessage={onSendMessage} isMobile={isMobile} />
    </div>
  );
}
