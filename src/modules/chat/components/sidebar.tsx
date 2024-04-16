"use client";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
/*  */

import { Link, useParams } from "react-router-dom";
import {
  format,
  isToday,
  differenceInDays,
  formatDistanceToNow,
} from "date-fns";
import { useState } from "react";
import { useChat } from "@/hooks/useChat";
import { ChatUserType } from "../data/schema";
import { useChatStore } from "../store/use-chat-store";
import { Badge } from "@/components/ui/badge";
import { IoAlertSharp } from "react-icons/io5";
import es from "date-fns/locale/es";
import { formatDifferenceDate } from "@/modules/shared/utils/formatDifferenceDate";
interface SidebarProps {
  isCollapsed: boolean;
  onClick?: () => void;
  isMobile: boolean;
}

export function Sidebar({ isCollapsed, isMobile }: SidebarProps) {
  const { id } = useParams();
  const [limit, setLimit] = useState(3);

  const { changeSelectedUser } = useChatStore();

  const { data } = useChat({
    limit,
  });

  const moreChats = () => [setLimit((prev) => prev + 3)];

  return (
    <div
      data-collapsed={isCollapsed}
      className="relative group flex flex-col h-full gap-4 p-2 data-[collapsed=true]:p-2 "
    >
      {!isCollapsed && (
        <div className="flex justify-between p-2 items-center">
          <div className="flex gap-2 items-center text-2xl">
            <p className="font-medium">Chats</p>
            <span className="text-zinc-300">({data.length})</span>
          </div>

          {/* <div>
            <Link
              to="#"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "h-9 w-9"
              )}
            >
              <MoreHorizontal size={20} />
            </Link>

            <Link
              to="#"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "h-9 w-9"
              )}
            >
              <SquarePen size={20} />
            </Link>
          </div> */}
        </div>
      )}

      <nav className="grid gap-1 group-[[data-collapsed=true]]:justify-center group-[[data-collapsed=true]]:px-2">
        {data.map((chat, index) =>
          isCollapsed ? (
            <TooltipProvider key={index}>
              <Tooltip key={index} delayDuration={0}>
                <TooltipTrigger asChild>
                  <Link
                    to={`/chat/${chat.id}`}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "h-11 w-11 md:h-16 md:w-16",

                      "dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white relative",
                      !chat.isRead && "bg-muted/60 dark:bg-muted/60"
                    )}
                    onClick={() => changeSelectedUser(chat)}
                  >
                    <Avatar className="flex justify-center items-center">
                      <AvatarFallback>{chat.uname[0]}</AvatarFallback>
                    </Avatar>

                    {!chat.isRead && (
                      <div className="absolute top-0 right-0 text-xs">
                        <Badge className=" w-5 h-5 rounded-full flex justify-center items-center  text-xs p-0">
                          <IoAlertSharp />
                        </Badge>
                      </div>
                    )}

                    <span className="sr-only">{chat.uname}</span>
                  </Link>
                </TooltipTrigger>

                <TooltipContent
                  side="right"
                  className="flex items-center gap-4"
                >
                  {chat.uname}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            <Link
              key={index}
              to={`/chat/${chat.id}`}
              className={cn(
                buttonVariants({ variant: "ghost", size: "xl" }),

                " dark:text-white dark:hover:bg-muted dark:hover:text-white shrink px-2",
                "justify-start gap-2",
                !chat.isRead && "bg-muted/60 dark:bg-muted/60"
              )}
              onClick={() => changeSelectedUser(chat)}
            >
              <Avatar className="flex justify-center items-center">
                <AvatarFallback>{chat.uname[0]}</AvatarFallback>
              </Avatar>

              <div className="flex flex-col max-w-[80%]">
                <span className="truncate ">{chat.uname}</span>
                <span className="text-zinc-300 text-xs truncate ">
                  Nuevo mensaje
                </span>
              </div>

              <div className="ml-auto flex flex-col items-center gap-1">
                {!chat.isRead && (
                  <Badge className=" w-4 h-4 rounded-full flex justify-center items-center  text-xs p-0">
                    <IoAlertSharp />
                  </Badge>
                )}

                <p className="text-xs ">
                  {formatDifferenceDate(chat.latestMessage)}
                </p>
              </div>
            </Link>
          )
        )}
      </nav>
    </div>
  );
}
