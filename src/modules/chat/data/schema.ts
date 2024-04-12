export type MessageType = {
  date: Date;
  device: string;
  image?: string;
  type: "text" | "image";
  isSent: boolean;
  message: string;
};

export type ChatUserType = {
  id: string;
  isRead: 1 | 0;
  latestMessage: Date;
  uname: string;
};
