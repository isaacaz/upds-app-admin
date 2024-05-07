import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { CalendarAnalytics } from "../components/calendar-analytics";
import { EventsOfRange, TotalEvents } from "../components/calendar-metrics";
import { PendingChats } from "../components/chat-metrics";
import { TotalFaqs } from "../components/faq-metrics";
import {
  AnnouncementsInBanner,
  TotaAnnouncements,
} from "../components/announcements-metrics";
import { ChatActivity } from "../components/chat-activity";
import { Wrench } from "lucide-react";
import { Can } from "../../ability/can";
import { useAuth } from "@/modules/auth/hooks/use-auth";
import { LatestNotifications } from "../components/notification-metrics";

export default function DashboardPage() {
  const { user } = useAuth();
  return (
    <>
      <Can I="LISTAR" a="DASHBOARD">
        <div className="flex-1 space-y-4 p-8 pt-6 h-full">
          <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          </div>

          <Tabs defaultValue="overview" className="space-y-4 h-[90%]">
            <TabsList>
              <TabsTrigger value="overview">General</TabsTrigger>
              <TabsTrigger value="notifications" disabled>
                Comunicados
              </TabsTrigger>
              <TabsTrigger value="chat" disabled>
                Chat
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <PendingChats />
                <TotaAnnouncements />
                <TotalFaqs />
                <TotalEvents />
              </div>

              <div className="grid gap-4  lg:grid-cols-7">
                <CalendarAnalytics />

                <EventsOfRange className="lg:col-span-3 " />
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <LatestNotifications />

                <AnnouncementsInBanner />
              </div>

              <ChatActivity />
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4 h-full ">
              <div className="h-full  grid place-content-center">
                <h1 className="font-bold text-5xl flex gap-2">
                  Proximamente <Wrench size={50} />
                </h1>
              </div>
            </TabsContent>

            <TabsContent value="chat" className="space-y-4 h-full ">
              <div className="h-full  grid place-content-center">
                <h1 className="font-bold text-5xl flex gap-2">
                  Proximamente <Wrench size={50} />
                </h1>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </Can>

      <Can not I="LISTAR" a="DASHBOARD">
        <div className="p-8 h-full grid place-items-center">
          <h1 className="text-4xl text-center">
            BIENVENIDO <br />
            <span className="font-bold">{user.name}</span>
          </h1>
        </div>
      </Can>
    </>
  );
}
