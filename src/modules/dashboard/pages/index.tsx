import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { EventsBar } from "../components/events-bar";
import { EventsOfWeek, TotalEvents } from "../components/calendar-metrics";
import { PendingChats } from "../components/chat-metrics";
import { TotalFaqs } from "../components/faq-metrics";
import { TotaAnnouncements } from "../components/announcements-metrics";
import { ChatActivity } from "../components/chat-activity";
import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <div className="flex-1 space-y-4 p-8 pt-6 h-full">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          {/*  <div className="flex items-center space-x-2">
            <CalendarDateRangePicker />
            <Button>Download</Button>
          </div> */}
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
              <Card className="lg:col-span-4">
                <CardHeader>
                  <CardTitle>Eventos</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <EventsBar />
                </CardContent>
              </Card>
              <Card className="lg:col-span-3 w-full">
                <CardHeader>
                  <CardTitle>Eventos de la Semana</CardTitle>
                </CardHeader>
                <CardContent className="w-full">
                  <EventsOfWeek />
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Link to="/calendario-academico">
                    <Button variant="outline">Ver Todos</Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Actividad de Mensajeria</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ChatActivity />
              </CardContent>
            </Card>
            {/*  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              
              <Card className="col-span-4">
                <CardHeader>
                  <CardTitle>Eventos de la Semana</CardTitle>
                </CardHeader>
                <CardContent>
                  <EventsOfWeek />
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button variant="outline">Ver Todos</Button>
                </CardFooter>
              </Card>
            </div> */}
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
    </>
  );
}
