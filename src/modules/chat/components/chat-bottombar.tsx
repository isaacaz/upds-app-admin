import { FileImage, SendHorizontal, ThumbsUp } from "lucide-react";
import { Link } from "react-router-dom";
import React, { useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EmojiPicker } from "../../../components/custom/emoji-picker";
import { MessageType } from "../data/schema";
import { InputTextarea } from "primereact/inputtextarea";
import storageService from "@/services/storageService";

interface ChatBottombarProps {
  onSendMessage: (newMessage: MessageType) => void;
  isMobile: boolean;
  openImageSelecter: () => void;
  selectedImage: File | null;
  clearFiles: () => void;
}

export default function ChatBottombar({
  onSendMessage,
  isMobile,
  openImageSelecter,
  selectedImage,
  clearFiles,
}: ChatBottombarProps) {
  const BottombarIcons = [{ icon: FileImage, action: openImageSelecter }];
  const [isLoading, setIsLoading] = useState(false);

  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
  };

  const handleThumbsUp = () => {
    const newMessage: MessageType = {
      message: "👍",
      isSent: false,
      date: new Date(),
      device: "null",
      type: "text",
    };

    onSendMessage(newMessage);
    //setMessage("");
  };

  const handleSend = async () => {
    setIsLoading(true);

    if (selectedImage) {
      const image = await storageService.onUploadFile(
        selectedImage,
        [selectedImage.name],
        "chat"
      );

      const newMessage: MessageType = {
        date: new Date(),
        device: "null",
        isSent: false,
        message,
        type: "image",
        image: image.url,
      };

      onSendMessage(newMessage);
      setMessage("");
      clearFiles();
    } else if (message.trim()) {
      const newMessage: MessageType = {
        date: new Date(),
        device: "null",
        isSent: false,
        message: message,
        type: "text",
      };

      onSendMessage(newMessage);
      setMessage("");

      if (inputRef.current) {
        inputRef.current.focus();
      }
    }

    setIsLoading(false);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }

    if (event.key === "Enter" && event.shiftKey) {
      event.preventDefault();
      setMessage((prev) => prev + "\n");
    }
  };

  return (
    <div className="p-2 flex justify-between w-full items-center gap-2">
      <div className="flex">
        {/*  <Popover>
          <PopoverTrigger asChild>
            <Link
              to="#"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "h-9 w-9",
                "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white"
              )}
            >
              <PlusCircle size={20} className="text-muted-foreground" />
            </Link>
          </PopoverTrigger>
          
          <PopoverContent side="top" className="w-full p-2">
            {message.trim() || isMobile ? (
              <div className="flex gap-2">
                <Link
                  to="#"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "h-9 w-9",
                    "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white"
                  )}
                >
                  <Mic size={20} className="text-muted-foreground" />
                </Link>
                {BottombarIcons.map((icon, index) => (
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
              </div>
            ) : (
              <Link
                to="#"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "h-9 w-9",
                  "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white"
                )}
              >
                <Mic size={20} className="text-muted-foreground" />
              </Link>
            )}
          </PopoverContent>
        </Popover> */}
        {!isMobile && (
          <div className="flex">
            {BottombarIcons.map((icon, index) => (
              <button
                key={index}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "h-9 w-9",
                  "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white"
                )}
                onClick={icon.action}
              >
                <icon.icon size={20} className="text-muted-foreground" />
              </button>
            ))}
          </div>
        )}
      </div>

      <>
        <div
          className="w-full relative"
          /*       initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }} */
          /*  transition={{
            opacity: { duration: 0.05 },
            layout: {
              type: "spring",
              bounce: 0.15,
            },
          }} */
        >
          <InputTextarea
            autoComplete="off"
            value={message}
            ref={inputRef}
            onKeyDown={handleKeyPress}
            onChange={handleInputChange}
            name="message"
            placeholder="Aa"
            autoResize
            className=" w-full  resize-none max-h-52 !overflow-y-auto"
            disabled={isLoading}
          />

          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <EmojiPicker
              onChange={(value) => {
                setMessage(message + value);
                /*  if (inputRef.current) {
                  inputRef.current.focus();
                } */
              }}
            />
          </div>
        </div>

        {message.trim() || selectedImage ? (
          <button
            disabled={isLoading}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "h-9 w-9",
              "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white shrink-0"
            )}
            onClick={handleSend}
          >
            <SendHorizontal size={20} className="text-muted-foreground" />
          </button>
        ) : (
          <button
            disabled={isLoading}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "h-9 w-9",
              "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white shrink-0"
            )}
            onClick={handleThumbsUp}
          >
            <ThumbsUp size={20} className="text-muted-foreground" />
          </button>
        )}
      </>
    </div>
  );
}
