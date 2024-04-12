import ChatTopbar from "./chat-topbar";
import { ChatList } from "./chat-list";
import { ChatUserType, MessageType } from "../data/schema";

interface ChatProps {
  messages?: MessageType[];
  selectedUser: ChatUserType;
  isMobile: boolean;
  onSendMessage: (msg: MessageType) => void;
}

export function Chat({
  messages,
  selectedUser,
  isMobile,
  onSendMessage,
}: ChatProps) {
  return (
    <div className="flex flex-col justify-between w-full h-full">
      <ChatTopbar selectedUser={selectedUser} />

      <ChatList
        messages={messages}
        selectedUser={selectedUser}
        onSendMessage={onSendMessage}
        isMobile={isMobile}
      />
    </div>
  );
}
