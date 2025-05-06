import { Timestamp } from "firebase-admin/firestore";

export type Notification = {
  title: string;
  body: string;
  to: string;
  date: Timestamp;
};
