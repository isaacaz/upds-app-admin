import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChatUserType, MessageType } from "../data/schema";
import { cn } from "@/lib/utils";
import { Image } from "primereact/image";
import { BASE_URL } from "@/lib/constants";

type ChatMessageProps = {
  message: MessageType;
  selectedUser: ChatUserType;
};

const ChatMessage: React.FC<ChatMessageProps> = ({ message, selectedUser }) => {
  return (
    <div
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

        <div className="flex flex-col w-full max-w-xs">
          {message.type === "image" && message.image && (
            <Image
              src={message.image}
              preview
              imageClassName="w-full object-cover"
            />
          )}

          <span className=" bg-accent p-3 rounded-md max-w-xs">
            {message.message}
          </span>
        </div>

        {!message.isSent && (
          <Avatar className="flex justify-center items-center">
            <AvatarImage
              src={`${BASE_URL}/img/default-upds.png`}
              alt={"UPDS"}
              width={6}
              height={6}
              className="w-10 h-10 "
            />
            {/*  <AvatarFallback>UPDS</AvatarFallback> */}
          </Avatar>
        )}
      </div>
    </div>
  );
};
export default ChatMessage;
