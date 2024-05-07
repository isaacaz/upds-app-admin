import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useAnnouncementsPriorityByType,
  useAnnouncementsTotal,
} from "../hooks/use-announcement-metrics ";
import { SquareGanttChart } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { HTMLProps } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Image } from "primereact/image";
import { extractPlainText } from "@/helpers/extractPlainText";

const TotaAnnouncements = () => {
  const announcementsQuery = useAnnouncementsTotal();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Comunicados</CardTitle>
        <SquareGanttChart />
      </CardHeader>
      <CardContent>
        {announcementsQuery.isLoading ? (
          <Skeleton className="h-8 w-8" />
        ) : (
          <div className="text-2xl font-bold">{announcementsQuery.data}</div>
        )}

        {/*      <p className="text-xs text-muted-foreground">
          +50% desde el ultimo mes
        </p> */}
      </CardContent>
    </Card>
  );
};

type AnnouncementListProps = {
  start?: Date;
  end?: Date;
};

const AnnouncementList: React.FC<AnnouncementListProps> = () => {
  const announcementsPriorityQuery = useAnnouncementsPriorityByType({
    type: "superpriority",
  });

  if (announcementsPriorityQuery.isPending) return <AnnouncementSkeleton />;
  if (announcementsPriorityQuery.isLoading) return <AnnouncementSkeleton />;
  if (announcementsPriorityQuery.isError)
    return <div>Error: {announcementsPriorityQuery?.error?.message}</div>;
  if (
    !announcementsPriorityQuery.isLoading &&
    !announcementsPriorityQuery.data?.length
  )
    return <div>No hay comunicados</div>;

  const data = announcementsPriorityQuery.data ?? [];

  return (
    <ScrollArea className="">
      <div className="space-y-6 max-h-80 mr-4 ">
        {data.map((event) => {
          const dateEvent = event.dateLimit?.toLocaleDateString("es-ES", {
            year: "2-digit",
            month: "2-digit",
            day: "2-digit",
          });

          return (
            <div
              className={cn(["flex items-center gap-4 relative  "])}
              key={event.id}
            >
              <Image
                imageClassName="size-10 w-full"
                src={event.images[0].url}
                preview
              />

              <div className="space-y-1 flex-1">
                <p className="text-sm font-medium leading-none">
                  {event.title}
                </p>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {extractPlainText(event.description)}
                </p>
              </div>

              <div className={cn(["ml-auto font-medium text-sm text-center"])}>
                <p>Visible Hasta</p>
                <p>{dateEvent}</p>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
};

type AnnouncementsInBannerProps = HTMLProps<HTMLDivElement>;

const AnnouncementsInBanner: React.FC<AnnouncementsInBannerProps> = (props) => {
  const { className } = props;

  return (
    <Card className={cn(["w-full", className])}>
      <CardHeader>
        <CardTitle>Comunicados Superprioritarios</CardTitle>
        <CardDescription>
          Comunicados que son mostrados en una ventana emergente cuando el
          usuario ingresa a la app
        </CardDescription>
      </CardHeader>
      <CardContent className="w-full">
        <AnnouncementList />
      </CardContent>
      <CardFooter className="flex justify-end">
        <Link to="/comunicados">
          <Button variant="outline">Ver Todos</Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

const AnnouncementSkeleton = () => {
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
export { TotaAnnouncements, AnnouncementsInBanner };
