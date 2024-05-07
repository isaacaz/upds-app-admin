import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { SquareGanttChart } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { HTMLProps } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  useNotifications,
  useNotificationsTotal,
} from "../hooks/use-notification-metrics ";

const TotaNotifications = () => {
  const NotificationsQuery = useNotificationsTotal();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Notificaciones</CardTitle>
        <SquareGanttChart />
      </CardHeader>
      <CardContent>
        {NotificationsQuery.isLoading ? (
          <Skeleton className="h-8 w-8" />
        ) : (
          <div className="text-2xl font-bold">{NotificationsQuery.data}</div>
        )}

        {/*      <p className="text-xs text-muted-foreground">
          +50% desde el ultimo mes
        </p> */}
      </CardContent>
    </Card>
  );
};

type NotificationListProps = {
  start?: Date;
  end?: Date;
};

const NotificationList: React.FC<NotificationListProps> = () => {
  const notificationsQuery = useNotifications({
    order: {
      field: "date",
      direction: "desc",
    },
    limitResults: 10,
  });

  if (notificationsQuery.isPending) return <NotificationSkeleton />;
  if (notificationsQuery.isLoading) return <NotificationSkeleton />;
  if (notificationsQuery.isError)
    return <div>Error: {notificationsQuery?.error?.message}</div>;
  if (!notificationsQuery.isLoading && !notificationsQuery.data?.length)
    return <div>No hay notificaciones</div>;

  const data = notificationsQuery.data ?? [];

  return (
    <ScrollArea className="">
      <div className="space-y-6 max-h-80 mr-4 ">
        {data.map((notification) => {
          const dateEvent = notification.date?.toLocaleDateString("es-ES", {
            year: "2-digit",
            month: "2-digit",
            day: "2-digit",
          });

          return (
            <div
              className={cn(["flex items-center gap-4 relative  "])}
              key={notification.id}
            >
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">
                  {notification.title}
                </p>
                <p className="text-sm text-muted-foreground line-clamp-4">
                  {notification.body}
                </p>
              </div>

              <div className={cn(["ml-auto font-medium text-sm"])}>
                {dateEvent}
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
};

type LatestNotificationsProps = HTMLProps<HTMLDivElement>;

const LatestNotifications: React.FC<LatestNotificationsProps> = (props) => {
  const { className } = props;

  return (
    <Card className={cn(["w-full", className])}>
      <CardHeader>
        <CardTitle>Notificaciones Enviadas</CardTitle>
        <CardDescription>
          Ultimas notificaciones que recibieron los usuarios
        </CardDescription>
      </CardHeader>
      <CardContent className="w-full">
        <NotificationList />
      </CardContent>
      <CardFooter className="flex justify-end">
        <Link to="/notificaciones">
          <Button variant="outline">Ver Todos</Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

const NotificationSkeleton = () => {
  return (
    <div className={cn(["flex items-center relative  "])}>
      <div className="w-1 h-1 rounded-full bg-primary"></div>

      <div className="space-y-2 ml-3">
        <Skeleton className="w-32 md:w-52 h-3" />
        <Skeleton className="w-20 h-3" />
      </div>

      <div className={cn(["ml-auto "])}>
        <Skeleton className="w-20 h-3" />
      </div>
    </div>
  );
};

export { TotaNotifications, LatestNotifications };
