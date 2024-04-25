import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ChatUserType } from "../data/schema";
import { formatDistanceToNow } from "date-fns";
import es from "date-fns/locale/es";

interface ChatTopbarProps {
  selectedUser: ChatUserType;
}

export const TopbarIcons = [];

export default function ChatTopbar({ selectedUser }: ChatTopbarProps) {
  return (
    <div className="w-full h-20 flex p-4 justify-between items-center border-b">
      <div className="flex items-center gap-2">
        <Avatar className="flex justify-center items-center">
          <AvatarFallback>{selectedUser.uname[0]}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-medium">{selectedUser.uname}</span>
          <span className="text-xs">
            {formatDistanceToNow(selectedUser.latestMessage, {
              locale: es,
            })}
          </span>
        </div>
      </div>

      {/*    <div>
        {TopbarIcons.map((icon, index) => (
          <Link
            key={index}
            to="#"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "h-9 w-9",
              "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white"
            )}
          >
            <icon.icon size={20} className="text-muted-foreground" />
          </Link>
        ))}
      </div> */}
    </div>
  );
}
